import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ChevronDown,
  ExternalLink,
  KeyRound,
  Search,
  Send,
  ShieldCheck,
  Zap,
} from 'lucide-react';

const HTTP_METHODS = ['get', 'post', 'put', 'patch', 'delete', 'options', 'head'];
const ALL_ENDPOINTS = 'All endpoints';

function readPointer(root, reference) {
  return reference
    .replace(/^#\//, '')
    .split('/')
    .map((part) => part.replace(/~1/g, '/').replace(/~0/g, '~'))
    .reduce((value, part) => value?.[part], root);
}

function exampleFromSchema(spec, originalSchema, depth = 0, seen = new Set()) {
  if (!originalSchema || depth > 4) return null;

  let schema = originalSchema;
  if (schema.$ref && !seen.has(schema.$ref)) {
    const target = readPointer(spec, schema.$ref);
    if (target) {
      seen = new Set(seen);
      seen.add(schema.$ref);
      schema = { ...target, ...schema };
    }
  }

  if (Object.hasOwn(schema, 'example')) return schema.example;
  if (Object.hasOwn(schema, 'default')) return schema.default;
  if (Array.isArray(schema.enum) && schema.enum.length) return schema.enum[0];
  if (Array.isArray(schema.allOf)) {
    return Object.assign(
      {},
      ...schema.allOf.map((part) => exampleFromSchema(spec, part, depth + 1, seen)),
    );
  }
  if (Array.isArray(schema.oneOf) && schema.oneOf.length) {
    return exampleFromSchema(spec, schema.oneOf[0], depth + 1, seen);
  }
  if (Array.isArray(schema.anyOf) && schema.anyOf.length) {
    return exampleFromSchema(spec, schema.anyOf[0], depth + 1, seen);
  }

  if (schema.type === 'object' || schema.properties) {
    return Object.fromEntries(
      Object.entries(schema.properties || {}).map(([key, value]) => [
        key,
        exampleFromSchema(spec, value, depth + 1, seen),
      ]),
    );
  }
  if (schema.type === 'array') {
    return schema.items ? [exampleFromSchema(spec, schema.items, depth + 1, seen)] : [];
  }
  if (schema.type === 'integer' || schema.type === 'number') return 0;
  if (schema.type === 'boolean') return false;
  if (schema.type === 'string') return '';
  return null;
}

function getOperations(spec) {
  return Object.entries(spec.paths || {}).flatMap(([path, pathItem]) =>
    HTTP_METHODS.flatMap((method) => {
      const operation = pathItem[method];
      if (!operation) return [];

      const parameters = new Map();
      [...(pathItem.parameters || []), ...(operation.parameters || [])].forEach((parameter) => {
        parameters.set(`${parameter.in}:${parameter.name}`, parameter);
      });

      return [
        {
          path,
          method,
          operation,
          parameters: [...parameters.values()],
          tag: operation.tags?.[0] || 'Other',
          id: operation.operationId || `${method}:${path}`,
        },
      ];
    }),
  );
}

function requiresAuthentication(spec, operation) {
  if (Array.isArray(operation.security)) return operation.security.length > 0;
  return Array.isArray(spec.security) && spec.security.length > 0;
}

function readableDescription(value) {
  return String(value || '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function OperationCard({ item, spec, apiServer, token }) {
  const [expanded, setExpanded] = useState(false);
  const [values, setValues] = useState(() =>
    Object.fromEntries(
      item.parameters.map((parameter) => [
        `${parameter.in}:${parameter.name}`,
        parameter.example ?? parameter.schema?.default ?? '',
      ]),
    ),
  );
  const [body, setBody] = useState(() => {
    const content = item.operation.requestBody?.content || {};
    const mediaType = content['application/json'] ? 'application/json' : Object.keys(content)[0];
    const schema = mediaType ? content[mediaType]?.schema : undefined;
    return schema ? JSON.stringify(exampleFromSchema(spec, schema), null, 2) : '{\n  \n}';
  });
  const [result, setResult] = useState(null);
  const [sending, setSending] = useState(false);
  const authenticated = requiresAuthentication(spec, item.operation);
  const requestContent = item.operation.requestBody?.content || {};
  const bodyMediaType = requestContent['application/json']
    ? 'application/json'
    : Object.keys(requestContent)[0];

  async function sendRequest(event) {
    event.preventDefault();
    setResult(null);

    const headers = { Accept: 'application/json' };
    let requestPath = item.path;
    let requestBody;

    for (const parameter of item.parameters) {
      const key = `${parameter.in}:${parameter.name}`;
      const value = values[key];
      if (parameter.required && (value === '' || value == null)) {
        setResult({ error: `Enter a value for the required ${parameter.in} parameter "${parameter.name}".` });
        return;
      }
      if (value === '' || value == null) continue;

      if (parameter.in === 'path') {
        requestPath = requestPath.replace(`{${parameter.name}}`, encodeURIComponent(value));
      } else if (parameter.in === 'query') {
        headers[`__query:${parameter.name}`] = String(value);
      } else if (parameter.in === 'header') {
        headers[parameter.name] = String(value);
      } else if (parameter.in === 'cookie') {
        setResult({ error: 'Cookie parameters are not supported by this browser API explorer.' });
        return;
      }
    }

    if (authenticated && token.trim()) {
      headers.Authorization = `Bearer ${token.trim()}`;
    }

    if (item.operation.requestBody && bodyMediaType) {
      if (bodyMediaType !== 'application/json') {
        setResult({ error: `This explorer sends JSON request bodies; this endpoint requires ${bodyMediaType}.` });
        return;
      }
      try {
        requestBody = JSON.parse(body);
      } catch {
        setResult({ error: 'Request body must be valid JSON.' });
        return;
      }
      headers['Content-Type'] = bodyMediaType;
    }

    let url;
    try {
      url = new URL(
        `${apiServer.trim().replace(/\/+$/, '')}/${requestPath.replace(/^\/+/, '')}`,
      );
      if (!['http:', 'https:'].includes(url.protocol)) {
        throw new Error('Unsupported URL protocol');
      }
    } catch {
      setResult({ error: 'Enter a valid HTTP or HTTPS API server URL.' });
      return;
    }
    Object.entries(headers).forEach(([name, value]) => {
      if (name.startsWith('__query:')) {
        url.searchParams.set(name.slice('__query:'.length), value);
        delete headers[name];
      }
    });

    const startedAt = performance.now();
    setSending(true);
    try {
      const response = await fetch(url, {
        method: item.method.toUpperCase(),
        headers,
        ...(requestBody !== undefined ? { body: JSON.stringify(requestBody) } : {}),
      });
      const text = await response.text();
      let responseBody = text;
      if (text) {
        try {
          responseBody = JSON.parse(text);
        } catch {
          responseBody = text;
        }
      }
      setResult({
        status: response.status,
        statusText: response.statusText,
        duration: Math.round(performance.now() - startedAt),
        body: responseBody,
      });
    } catch (error) {
      setResult({
        error:
          error instanceof Error
            ? `${error.message}. The API may be unavailable or may not allow browser requests (CORS).`
            : 'The request could not be completed.',
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <article className={`operation-card ${expanded ? 'is-expanded' : ''}`}>
      <button
        className="operation-summary"
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((current) => !current)}
      >
        <span className={`method-badge method-${item.method}`}>{item.method}</span>
        <span className="operation-route">{item.path}</span>
        <span className="operation-title">{item.operation.summary || item.operation.operationId}</span>
        <ChevronDown className="operation-chevron" size={18} aria-hidden="true" />
      </button>

      {expanded && (
        <div className="operation-details">
          {item.operation.description && (
            <p className="operation-description">{readableDescription(item.operation.description)}</p>
          )}

          {authenticated && (
            <div className="auth-notice">
              <ShieldCheck size={16} />
              <span>
                This operation requires a personal access token.
                {token.trim() ? ' The token will be sent as a Bearer token.' : ' Add one in the authorization field above.'}
              </span>
            </div>
          )}

          {item.parameters.length > 0 && (
            <div className="parameter-grid">
              {item.parameters.map((parameter) => {
                const key = `${parameter.in}:${parameter.name}`;
                return (
                  <label className="field" key={key}>
                    <span className="field-label">
                      {parameter.name}
                      {parameter.required && <span className="required-mark"> *</span>}
                      <span className="parameter-location">{parameter.in}</span>
                    </span>
                    <input
                      value={values[key] ?? ''}
                      onChange={(event) =>
                        setValues((current) => ({ ...current, [key]: event.target.value }))
                      }
                      placeholder={parameter.description || parameter.schema?.type || 'Value'}
                      aria-label={`${parameter.name} (${parameter.in})`}
                    />
                  </label>
                );
              })}
            </div>
          )}

          {item.operation.requestBody && (
            <label className="field request-body-field">
              <span className="field-label">
                Request body
                {item.operation.requestBody.required && <span className="required-mark"> *</span>}
                <span className="parameter-location">{bodyMediaType || 'JSON'}</span>
              </span>
              <textarea
                spellCheck="false"
                value={body}
                onChange={(event) => setBody(event.target.value)}
                aria-label="Request body JSON"
              />
            </label>
          )}

          <div className="try-row">
            <button className="try-button" type="button" onClick={sendRequest} disabled={sending}>
              <Send size={15} />
              {sending ? 'Sending request…' : 'Try this request'}
            </button>
            <span className="try-hint">Requests are sent only when you click this button.</span>
          </div>

          {result && (
            <section className={`response-panel ${result.error ? 'response-error' : ''}`}>
              <div className="response-heading">
                <strong>
                  {result.error
                    ? 'Request failed'
                    : `HTTP ${result.status} ${result.statusText}`}
                </strong>
                {Number.isFinite(result.duration) && <span>{result.duration} ms</span>}
              </div>
              <pre>{result.error || JSON.stringify(result.body, null, 2) || '(empty response)'}</pre>
            </section>
          )}
        </div>
      )}
    </article>
  );
}

function App() {
  const [spec, setSpec] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState(ALL_ENDPOINTS);
  const [token, setToken] = useState('');
  const [apiServer, setApiServer] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/openapi-spec.json')
      .then((response) => {
        if (!response.ok) throw new Error(`API specification returned HTTP ${response.status}.`);
        return response.json();
      })
      .then((loadedSpec) => {
        if (!active) return;
        setSpec(loadedSpec);
        setApiServer(loadedSpec.servers?.[0]?.url || window.location.origin);
      })
      .catch((error) => {
        if (active) {
          setLoadError(error instanceof Error ? error.message : 'The API specification could not be loaded.');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const operations = useMemo(() => (spec ? getOperations(spec) : []), [spec]);
  const categories = useMemo(() => {
    const counts = new Map();
    operations.forEach((item) => counts.set(item.tag, (counts.get(item.tag) || 0) + 1));
    return [...counts.entries()].map(([tag, count]) => ({ tag, count }));
  }, [operations]);
  const visibleOperations = useMemo(() => {
    const query = search.trim().toLowerCase();
    return operations.filter((item) => {
      if (selectedTag !== ALL_ENDPOINTS && item.tag !== selectedTag) return false;
      if (!query) return true;
      const searchable = [
        item.path,
        item.method,
        item.tag,
        item.operation.summary,
        item.operation.operationId,
        item.operation.description,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return searchable.includes(query);
    });
  }, [operations, search, selectedTag]);

  const groupedOperations = useMemo(() => {
    const groups = new Map();
    visibleOperations.forEach((item) => {
      if (!groups.has(item.tag)) groups.set(item.tag, []);
      groups.get(item.tag).push(item);
    });
    return [...groups.entries()];
  }, [visibleOperations]);

  if (loadError) {
    return (
      <main className="load-state">
        <div className="load-state-card">
          <Zap className="load-state-icon" size={28} />
          <h1>API hub could not start</h1>
          <p>{loadError}</p>
          <p>Make sure <code>openapi-spec.json</code> is included in the deployed site.</p>
        </div>
      </main>
    );
  }

  if (!spec) {
    return (
      <main className="load-state">
        <div className="load-state-card loading-card">
          <span className="loading-orb" />
          <p>Loading the JAQ API hub…</p>
        </div>
      </main>
    );
  }

  const schemaCount = Object.keys(spec.components?.schemas || {}).length;
  const pathCount = Object.keys(spec.paths || {}).length;
  const apiTitle = spec.info?.title || 'JAQ OF ALL TRADES API';
  const description = readableDescription(spec.info?.description).split('---')[0].slice(0, 220);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="JAQ OF ALL TRADES API home">
          <span className="brand-mark"><Zap size={19} fill="currentColor" /></span>
          <span className="brand-name">JAQ<span>ARIZ</span></span>
        </a>
        <div className="topbar-right">
          <span className="live-pill"><span /> API HUB</span>
          <a className="topbar-link" href="https://jaqariz.com" target="_blank" rel="noreferrer">
            Main site <ExternalLink size={14} />
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-glow hero-glow-gold" />
        <div className="hero-glow hero-glow-blue" />
        <div className="hero-content">
          <div className="eyebrow"><Activity size={14} /> DEVELOPER PORTAL <span>·</span> OPENAPI {spec.openapi}</div>
          <h1>{apiTitle.replace(' — Official API', '')}<br /><span>built to move.</span></h1>
          <p className="hero-description">{description || 'Explore endpoints, inspect schemas, and make requests to the JAQ platform API.'}</p>
          <div className="hero-stats">
            <div><strong>{pathCount}</strong><span>PATHS</span></div>
            <div><strong>{operations.length}</strong><span>OPERATIONS</span></div>
            <div><strong>{schemaCount}</strong><span>SCHEMAS</span></div>
          </div>
        </div>
        <div className="hero-stamp" aria-hidden="true"><Zap size={36} /><span>JAQ<br />API</span></div>
      </section>

      <div className="explorer-layout">
        <aside className="sidebar">
          <div className="sidebar-heading">API CATALOG <span>{categories.length}</span></div>
          <button
            type="button"
            className={`category-button ${selectedTag === ALL_ENDPOINTS ? 'active' : ''}`}
            onClick={() => setSelectedTag(ALL_ENDPOINTS)}
          >
            <span>{ALL_ENDPOINTS}</span><span className="category-count">{operations.length}</span>
          </button>
          <nav className="category-list" aria-label="API categories">
            {categories.map(({ tag, count }) => (
              <button
                type="button"
                key={tag}
                className={`category-button ${selectedTag === tag ? 'active' : ''}`}
                onClick={() => setSelectedTag(tag)}
              >
                <span>{tag}</span><span className="category-count">{count}</span>
              </button>
            ))}
          </nav>
          <div className="sidebar-note">
            <ShieldCheck size={15} />
            <span>Protected endpoints use a personal access token.</span>
          </div>
        </aside>

        <main className="explorer">
          <div className="explorer-heading">
            <div>
              <div className="section-kicker">REFERENCE</div>
              <h2>Explore the API</h2>
              <p>{visibleOperations.length} {visibleOperations.length === 1 ? 'operation' : 'operations'} available</p>
            </div>
            <label className="search-box">
              <Search size={17} aria-hidden="true" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search endpoints…"
                aria-label="Search endpoints"
              />
              {search && <button type="button" onClick={() => setSearch('')} aria-label="Clear search">×</button>}
            </label>
          </div>

          <section className="connection-panel" aria-label="API connection settings">
            <label className="connection-field server-field">
              <span>API SERVER</span>
              <input
                type="url"
                value={apiServer}
                onChange={(event) => setApiServer(event.target.value)}
                aria-label="API server URL"
              />
            </label>
            <label className="connection-field token-field">
              <span><KeyRound size={13} /> PERSONAL ACCESS TOKEN</span>
              <input
                type="password"
                value={token}
                onChange={(event) => setToken(event.target.value)}
                placeholder="Enter token for protected endpoints"
                autoComplete="off"
                aria-label="Personal access token"
              />
            </label>
            <div className="token-safety"><ShieldCheck size={14} /> Kept in this tab only</div>
          </section>

          {groupedOperations.length > 0 ? (
            groupedOperations.map(([tag, items]) => (
              <section className="operation-group" key={tag}>
                <div className="group-heading">
                  <h3>{tag}</h3>
                  <span>{items.length} {items.length === 1 ? 'operation' : 'operations'}</span>
                </div>
                <div className="operation-list">
                  {items.map((item) => (
                    <OperationCard
                      key={item.id}
                      item={item}
                      spec={spec}
                      apiServer={apiServer}
                      token={token}
                    />
                  ))}
                </div>
              </section>
            ))
          ) : (
            <div className="empty-state">
              <Search size={22} />
              <strong>No endpoints found</strong>
              <span>Try another search term or choose a different category.</span>
            </div>
          )}

          <footer className="page-footer">
            <span>JAQ OF ALL TRADES <b>·</b> API {spec.info?.version || '1.0.0'}</span>
            <span>Requests are made directly from your browser.</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
