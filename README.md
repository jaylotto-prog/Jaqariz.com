{
  "openapi": "3.0.3",
  "info": {
    "title": "JAQ OF ALL TRADES💰 — Official API",
    "description": "# 💰 JAQ OF ALL TRADES — Interactive API Hub\n\nWelcome to the bright, complete OpenAPI 3.0.3 specification for the **JAQ OF ALL TRADES💰** platform — featuring **272 endpoints**, **530 operations**, **52 data schemas**, and **15 live backend functions**.\n\n---\n\n### 🔐 Quick-Start Authentication\nMost entity endpoints require a **Personal Access Token** sent as:\n```http\nAuthorization: Bearer <your_token>\n```\n> 💡 **Testing in Swagger UI / Postman / Scalar:** Click **Authorize** at the top, paste your token, and start testing any endpoint right away. *(Note: **⚡ Backend Functions** forward your request headers directly and handle their own auth.)*\n\n---\n\n### 🌈 Platform Modules Included\n| Module | Highlights |\n| :--- | :--- |\n| ⚡ **Backend Functions** | Stripe & Apple Pay checkouts, automated mastering, broadcasts, live alerts, comments & likes |\n| 🎵 **Music, Streaming & Mastering** | Tracks, playlists, streams, artist profiles, mastering orders, listener payments, revenue pools & withdrawals |\n| 🛒 **Marketplace & Ebooks** | Digital storefronts, marketplace settings & paid ebooks |\n| ✨ **Holy AI** | AI conversations & Holy AI subscriptions |\n| 👑 **WWP Creator Hub** | Creator profiles, applications, posts, subscriptions & unlocks |\n| 📡 **Live, Social & Community** | Live sessions, passes, comments, signals, groups, stories, posts, events & messaging |\n| 📅 **Services, Jobs & Coaching** | Service bookings, appointments, car service, coaching sessions, job postings & applications |\n| 🔐 **Vault, Verification & Admin** | Encrypted vault files/shares, user verification, notifications, push subscriptions & reports |\n\n---\n\n### 🔎 List Endpoint Query Cheat Sheet\n- `q`: JSON filter object — e.g. `{\"status\":\"active\"}`\n- `limit`: Max records to return *(default `100`)*\n- `skip`: Pagination offset *(default `0`)*\n- `sort_by`: Sort field — prefix with `-` for descending *(e.g. `-created_date`)*\n",
    "version": "1.0.0",
    "x-theme": {
      "accentColor": "#FFD700",
      "secondaryColor": "#00F5FF",
      "highlightColor": "#FF2E97",
      "style": "vibrant-gold-neon"
    }
  },
  "servers": [
    {
      "url": "https://connect-grow-copy-afe0bfdd.base44.app/api",
      "description": "🚀 Production API Server — JAQ OF ALL TRADES💰"
    }
  ],
  "security": [
    {
      "PersonalAccessTokenAuth": []
    }
  ],
  "paths": {
    "/entities/Ebook": {
      "get": {
        "tags": [
          "📚 Entities — Ebook"
        ],
        "summary": "📋 List Ebook records",
        "operationId": "list_Ebook",
        "description": "Retrieve a list of Ebook records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Ebook"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📚 Entities — Ebook"
        ],
        "summary": "✨ Create a Ebook record",
        "operationId": "create_Ebook",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Ebook"
              },
              "example": {
                "title": "Example title",
                "price": 0
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Ebook"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📚 Entities — Ebook"
        ],
        "summary": "⚠️ Delete multiple Ebook records",
        "operationId": "delete_many_Ebook",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "title": "Example title"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Ebook/bulk": {
      "post": {
        "tags": [
          "📚 Entities — Ebook"
        ],
        "summary": "⚡ Bulk create Ebook records",
        "operationId": "bulk_create_Ebook",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Ebook"
                }
              },
              "example": [
                {
                  "title": "Example title",
                  "price": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Ebook"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📚 Entities — Ebook"
        ],
        "summary": "🔄 Bulk update Ebook records",
        "operationId": "bulk_update_Ebook",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Ebook"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "title": "Example title",
                  "price": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Ebook"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Ebook/update-many": {
      "patch": {
        "tags": [
          "📚 Entities — Ebook"
        ],
        "summary": "🧩 Update many Ebook records by query",
        "operationId": "update_many_Ebook",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "title": "Example title"
                },
                "data": {
                  "$set": {
                    "title": "Example title"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Ebook/{Ebook_id}": {
      "get": {
        "tags": [
          "📚 Entities — Ebook"
        ],
        "summary": "🔍 Get a Ebook record by ID",
        "operationId": "get_Ebook",
        "parameters": [
          {
            "name": "Ebook_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Ebook"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📚 Entities — Ebook"
        ],
        "summary": "✏️ Update a Ebook record",
        "operationId": "update_Ebook",
        "parameters": [
          {
            "name": "Ebook_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Ebook"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Ebook"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📚 Entities — Ebook"
        ],
        "summary": "🗑️ Delete a Ebook record",
        "operationId": "delete_Ebook",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "Ebook_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Ebook/{Ebook_id}/restore": {
      "put": {
        "tags": [
          "📚 Entities — Ebook"
        ],
        "summary": "♻️ Restore a deleted Ebook record",
        "operationId": "restore_Ebook",
        "parameters": [
          {
            "name": "Ebook_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Ebook"
                }
              }
            }
          }
        }
      }
    },
    "/entities/AdminNotification": {
      "get": {
        "tags": [
          "🔔 Entities — AdminNotification"
        ],
        "summary": "📋 List AdminNotification records",
        "operationId": "list_AdminNotification",
        "description": "Retrieve a list of AdminNotification records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/AdminNotification"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🔔 Entities — AdminNotification"
        ],
        "summary": "✨ Create a AdminNotification record",
        "operationId": "create_AdminNotification",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/AdminNotification"
              },
              "example": {
                "type": "new_user",
                "title": "Example title",
                "message": "Example message"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/AdminNotification"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🔔 Entities — AdminNotification"
        ],
        "summary": "⚠️ Delete multiple AdminNotification records",
        "operationId": "delete_many_AdminNotification",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "type": "new_user"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/AdminNotification/bulk": {
      "post": {
        "tags": [
          "🔔 Entities — AdminNotification"
        ],
        "summary": "⚡ Bulk create AdminNotification records",
        "operationId": "bulk_create_AdminNotification",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/AdminNotification"
                }
              },
              "example": [
                {
                  "type": "new_user",
                  "title": "Example title",
                  "message": "Example message"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/AdminNotification"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🔔 Entities — AdminNotification"
        ],
        "summary": "🔄 Bulk update AdminNotification records",
        "operationId": "bulk_update_AdminNotification",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/AdminNotification"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "type": "new_user",
                  "title": "Example title",
                  "message": "Example message"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/AdminNotification"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/AdminNotification/update-many": {
      "patch": {
        "tags": [
          "🔔 Entities — AdminNotification"
        ],
        "summary": "🧩 Update many AdminNotification records by query",
        "operationId": "update_many_AdminNotification",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "type": "new_user"
                },
                "data": {
                  "$set": {
                    "type": "new_user"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/AdminNotification/{AdminNotification_id}": {
      "get": {
        "tags": [
          "🔔 Entities — AdminNotification"
        ],
        "summary": "🔍 Get a AdminNotification record by ID",
        "operationId": "get_AdminNotification",
        "parameters": [
          {
            "name": "AdminNotification_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/AdminNotification"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🔔 Entities — AdminNotification"
        ],
        "summary": "✏️ Update a AdminNotification record",
        "operationId": "update_AdminNotification",
        "parameters": [
          {
            "name": "AdminNotification_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/AdminNotification"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/AdminNotification"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🔔 Entities — AdminNotification"
        ],
        "summary": "🗑️ Delete a AdminNotification record",
        "operationId": "delete_AdminNotification",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "AdminNotification_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/AdminNotification/{AdminNotification_id}/restore": {
      "put": {
        "tags": [
          "🔔 Entities — AdminNotification"
        ],
        "summary": "♻️ Restore a deleted AdminNotification record",
        "operationId": "restore_AdminNotification",
        "parameters": [
          {
            "name": "AdminNotification_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/AdminNotification"
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicTrack": {
      "get": {
        "tags": [
          "🎵 Entities — MusicTrack"
        ],
        "summary": "📋 List MusicTrack records",
        "operationId": "list_MusicTrack",
        "description": "Retrieve a list of MusicTrack records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MusicTrack"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🎵 Entities — MusicTrack"
        ],
        "summary": "✨ Create a MusicTrack record",
        "operationId": "create_MusicTrack",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MusicTrack"
              },
              "example": {
                "title": "Example title",
                "artist_email": "Example artist_email",
                "audio_file_url": "Example audio_file_url",
                "price": 0
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MusicTrack"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎵 Entities — MusicTrack"
        ],
        "summary": "⚠️ Delete multiple MusicTrack records",
        "operationId": "delete_many_MusicTrack",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "title": "Example title"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicTrack/bulk": {
      "post": {
        "tags": [
          "🎵 Entities — MusicTrack"
        ],
        "summary": "⚡ Bulk create MusicTrack records",
        "operationId": "bulk_create_MusicTrack",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MusicTrack"
                }
              },
              "example": [
                {
                  "title": "Example title",
                  "artist_email": "Example artist_email",
                  "audio_file_url": "Example audio_file_url",
                  "price": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MusicTrack"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎵 Entities — MusicTrack"
        ],
        "summary": "🔄 Bulk update MusicTrack records",
        "operationId": "bulk_update_MusicTrack",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MusicTrack"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "title": "Example title",
                  "artist_email": "Example artist_email",
                  "audio_file_url": "Example audio_file_url",
                  "price": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MusicTrack"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicTrack/update-many": {
      "patch": {
        "tags": [
          "🎵 Entities — MusicTrack"
        ],
        "summary": "🧩 Update many MusicTrack records by query",
        "operationId": "update_many_MusicTrack",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "title": "Example title"
                },
                "data": {
                  "$set": {
                    "title": "Example title"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicTrack/{MusicTrack_id}": {
      "get": {
        "tags": [
          "🎵 Entities — MusicTrack"
        ],
        "summary": "🔍 Get a MusicTrack record by ID",
        "operationId": "get_MusicTrack",
        "parameters": [
          {
            "name": "MusicTrack_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MusicTrack"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎵 Entities — MusicTrack"
        ],
        "summary": "✏️ Update a MusicTrack record",
        "operationId": "update_MusicTrack",
        "parameters": [
          {
            "name": "MusicTrack_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MusicTrack"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MusicTrack"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎵 Entities — MusicTrack"
        ],
        "summary": "🗑️ Delete a MusicTrack record",
        "operationId": "delete_MusicTrack",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "MusicTrack_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicTrack/{MusicTrack_id}/restore": {
      "put": {
        "tags": [
          "🎵 Entities — MusicTrack"
        ],
        "summary": "♻️ Restore a deleted MusicTrack record",
        "operationId": "restore_MusicTrack",
        "parameters": [
          {
            "name": "MusicTrack_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MusicTrack"
                }
              }
            }
          }
        }
      }
    },
    "/entities/MrMafiaTribute": {
      "get": {
        "tags": [
          "🏆 Entities — MrMafiaTribute"
        ],
        "summary": "📋 List MrMafiaTribute records",
        "operationId": "list_MrMafiaTribute",
        "description": "Retrieve a list of MrMafiaTribute records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MrMafiaTribute"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🏆 Entities — MrMafiaTribute"
        ],
        "summary": "✨ Create a MrMafiaTribute record",
        "operationId": "create_MrMafiaTribute",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MrMafiaTribute"
              },
              "example": {
                "user_email": "Example user_email",
                "user_name": "Example user_name",
                "tribute_message": "Example tribute_message"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MrMafiaTribute"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🏆 Entities — MrMafiaTribute"
        ],
        "summary": "⚠️ Delete multiple MrMafiaTribute records",
        "operationId": "delete_many_MrMafiaTribute",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "user_email": "Example user_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MrMafiaTribute/bulk": {
      "post": {
        "tags": [
          "🏆 Entities — MrMafiaTribute"
        ],
        "summary": "⚡ Bulk create MrMafiaTribute records",
        "operationId": "bulk_create_MrMafiaTribute",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MrMafiaTribute"
                }
              },
              "example": [
                {
                  "user_email": "Example user_email",
                  "user_name": "Example user_name",
                  "tribute_message": "Example tribute_message"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MrMafiaTribute"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🏆 Entities — MrMafiaTribute"
        ],
        "summary": "🔄 Bulk update MrMafiaTribute records",
        "operationId": "bulk_update_MrMafiaTribute",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MrMafiaTribute"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "user_email": "Example user_email",
                  "user_name": "Example user_name",
                  "tribute_message": "Example tribute_message"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MrMafiaTribute"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MrMafiaTribute/update-many": {
      "patch": {
        "tags": [
          "🏆 Entities — MrMafiaTribute"
        ],
        "summary": "🧩 Update many MrMafiaTribute records by query",
        "operationId": "update_many_MrMafiaTribute",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "user_email": "Example user_email"
                },
                "data": {
                  "$set": {
                    "user_email": "Example user_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MrMafiaTribute/{MrMafiaTribute_id}": {
      "get": {
        "tags": [
          "🏆 Entities — MrMafiaTribute"
        ],
        "summary": "🔍 Get a MrMafiaTribute record by ID",
        "operationId": "get_MrMafiaTribute",
        "parameters": [
          {
            "name": "MrMafiaTribute_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MrMafiaTribute"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🏆 Entities — MrMafiaTribute"
        ],
        "summary": "✏️ Update a MrMafiaTribute record",
        "operationId": "update_MrMafiaTribute",
        "parameters": [
          {
            "name": "MrMafiaTribute_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MrMafiaTribute"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MrMafiaTribute"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🏆 Entities — MrMafiaTribute"
        ],
        "summary": "🗑️ Delete a MrMafiaTribute record",
        "operationId": "delete_MrMafiaTribute",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "MrMafiaTribute_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MrMafiaTribute/{MrMafiaTribute_id}/restore": {
      "put": {
        "tags": [
          "🏆 Entities — MrMafiaTribute"
        ],
        "summary": "♻️ Restore a deleted MrMafiaTribute record",
        "operationId": "restore_MrMafiaTribute",
        "parameters": [
          {
            "name": "MrMafiaTribute_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MrMafiaTribute"
                }
              }
            }
          }
        }
      }
    },
    "/entities/Message": {
      "get": {
        "tags": [
          "💬 Entities — Message"
        ],
        "summary": "📋 List Message records",
        "operationId": "list_Message",
        "description": "Retrieve a list of Message records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Message"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "💬 Entities — Message"
        ],
        "summary": "✨ Create a Message record",
        "operationId": "create_Message",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Message"
              },
              "example": {
                "sender_email": "Example sender_email",
                "receiver_email": "Example receiver_email",
                "content": "Example content"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Message"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💬 Entities — Message"
        ],
        "summary": "⚠️ Delete multiple Message records",
        "operationId": "delete_many_Message",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "sender_email": "Example sender_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Message/bulk": {
      "post": {
        "tags": [
          "💬 Entities — Message"
        ],
        "summary": "⚡ Bulk create Message records",
        "operationId": "bulk_create_Message",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Message"
                }
              },
              "example": [
                {
                  "sender_email": "Example sender_email",
                  "receiver_email": "Example receiver_email",
                  "content": "Example content"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Message"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💬 Entities — Message"
        ],
        "summary": "🔄 Bulk update Message records",
        "operationId": "bulk_update_Message",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Message"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "sender_email": "Example sender_email",
                  "receiver_email": "Example receiver_email",
                  "content": "Example content"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Message"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Message/update-many": {
      "patch": {
        "tags": [
          "💬 Entities — Message"
        ],
        "summary": "🧩 Update many Message records by query",
        "operationId": "update_many_Message",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "sender_email": "Example sender_email"
                },
                "data": {
                  "$set": {
                    "sender_email": "Example sender_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Message/{Message_id}": {
      "get": {
        "tags": [
          "💬 Entities — Message"
        ],
        "summary": "🔍 Get a Message record by ID",
        "operationId": "get_Message",
        "parameters": [
          {
            "name": "Message_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Message"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💬 Entities — Message"
        ],
        "summary": "✏️ Update a Message record",
        "operationId": "update_Message",
        "parameters": [
          {
            "name": "Message_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Message"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Message"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💬 Entities — Message"
        ],
        "summary": "🗑️ Delete a Message record",
        "operationId": "delete_Message",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "Message_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Message/{Message_id}/restore": {
      "put": {
        "tags": [
          "💬 Entities — Message"
        ],
        "summary": "♻️ Restore a deleted Message record",
        "operationId": "restore_Message",
        "parameters": [
          {
            "name": "Message_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Message"
                }
              }
            }
          }
        }
      }
    },
    "/entities/VerificationRequest": {
      "get": {
        "tags": [
          "✅ Entities — VerificationRequest"
        ],
        "summary": "📋 List VerificationRequest records",
        "operationId": "list_VerificationRequest",
        "description": "Retrieve a list of VerificationRequest records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VerificationRequest"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "✅ Entities — VerificationRequest"
        ],
        "summary": "✨ Create a VerificationRequest record",
        "operationId": "create_VerificationRequest",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VerificationRequest"
              },
              "example": {
                "user_email": "Example user_email",
                "reason": "Example reason"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VerificationRequest"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "✅ Entities — VerificationRequest"
        ],
        "summary": "⚠️ Delete multiple VerificationRequest records",
        "operationId": "delete_many_VerificationRequest",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "user_email": "Example user_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VerificationRequest/bulk": {
      "post": {
        "tags": [
          "✅ Entities — VerificationRequest"
        ],
        "summary": "⚡ Bulk create VerificationRequest records",
        "operationId": "bulk_create_VerificationRequest",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/VerificationRequest"
                }
              },
              "example": [
                {
                  "user_email": "Example user_email",
                  "reason": "Example reason"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VerificationRequest"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "✅ Entities — VerificationRequest"
        ],
        "summary": "🔄 Bulk update VerificationRequest records",
        "operationId": "bulk_update_VerificationRequest",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/VerificationRequest"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "user_email": "Example user_email",
                  "reason": "Example reason"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VerificationRequest"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VerificationRequest/update-many": {
      "patch": {
        "tags": [
          "✅ Entities — VerificationRequest"
        ],
        "summary": "🧩 Update many VerificationRequest records by query",
        "operationId": "update_many_VerificationRequest",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "user_email": "Example user_email"
                },
                "data": {
                  "$set": {
                    "user_email": "Example user_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VerificationRequest/{VerificationRequest_id}": {
      "get": {
        "tags": [
          "✅ Entities — VerificationRequest"
        ],
        "summary": "🔍 Get a VerificationRequest record by ID",
        "operationId": "get_VerificationRequest",
        "parameters": [
          {
            "name": "VerificationRequest_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VerificationRequest"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "✅ Entities — VerificationRequest"
        ],
        "summary": "✏️ Update a VerificationRequest record",
        "operationId": "update_VerificationRequest",
        "parameters": [
          {
            "name": "VerificationRequest_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VerificationRequest"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VerificationRequest"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "✅ Entities — VerificationRequest"
        ],
        "summary": "🗑️ Delete a VerificationRequest record",
        "operationId": "delete_VerificationRequest",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "VerificationRequest_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VerificationRequest/{VerificationRequest_id}/restore": {
      "put": {
        "tags": [
          "✅ Entities — VerificationRequest"
        ],
        "summary": "♻️ Restore a deleted VerificationRequest record",
        "operationId": "restore_VerificationRequest",
        "parameters": [
          {
            "name": "VerificationRequest_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VerificationRequest"
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPApplication": {
      "get": {
        "tags": [
          "📝 Entities — WWPApplication"
        ],
        "summary": "📋 List WWPApplication records",
        "operationId": "list_WWPApplication",
        "description": "Retrieve a list of WWPApplication records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPApplication"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📝 Entities — WWPApplication"
        ],
        "summary": "✨ Create a WWPApplication record",
        "operationId": "create_WWPApplication",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WWPApplication"
              },
              "example": {
                "applicant_email": "Example applicant_email",
                "legal_name": "Example legal_name",
                "date_of_birth": "Example date_of_birth",
                "phone": "Example phone",
                "address": "Example address",
                "id_type": "drivers_license",
                "id_number": "Example id_number",
                "stage_name": "Example stage_name",
                "signature": "Example signature",
                "signature_date": "Example signature_date",
                "consent_adult": true,
                "consent_responsibility": true,
                "consent_terms": true
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPApplication"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📝 Entities — WWPApplication"
        ],
        "summary": "⚠️ Delete multiple WWPApplication records",
        "operationId": "delete_many_WWPApplication",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "applicant_email": "Example applicant_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPApplication/bulk": {
      "post": {
        "tags": [
          "📝 Entities — WWPApplication"
        ],
        "summary": "⚡ Bulk create WWPApplication records",
        "operationId": "bulk_create_WWPApplication",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/WWPApplication"
                }
              },
              "example": [
                {
                  "applicant_email": "Example applicant_email",
                  "legal_name": "Example legal_name",
                  "date_of_birth": "Example date_of_birth",
                  "phone": "Example phone",
                  "address": "Example address",
                  "id_type": "drivers_license",
                  "id_number": "Example id_number",
                  "stage_name": "Example stage_name",
                  "signature": "Example signature",
                  "signature_date": "Example signature_date",
                  "consent_adult": true,
                  "consent_responsibility": true,
                  "consent_terms": true
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPApplication"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📝 Entities — WWPApplication"
        ],
        "summary": "🔄 Bulk update WWPApplication records",
        "operationId": "bulk_update_WWPApplication",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/WWPApplication"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "applicant_email": "Example applicant_email",
                  "legal_name": "Example legal_name",
                  "date_of_birth": "Example date_of_birth",
                  "phone": "Example phone",
                  "address": "Example address",
                  "id_type": "drivers_license",
                  "id_number": "Example id_number",
                  "stage_name": "Example stage_name",
                  "signature": "Example signature",
                  "signature_date": "Example signature_date",
                  "consent_adult": true,
                  "consent_responsibility": true,
                  "consent_terms": true
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPApplication"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPApplication/update-many": {
      "patch": {
        "tags": [
          "📝 Entities — WWPApplication"
        ],
        "summary": "🧩 Update many WWPApplication records by query",
        "operationId": "update_many_WWPApplication",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "applicant_email": "Example applicant_email"
                },
                "data": {
                  "$set": {
                    "applicant_email": "Example applicant_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPApplication/{WWPApplication_id}": {
      "get": {
        "tags": [
          "📝 Entities — WWPApplication"
        ],
        "summary": "🔍 Get a WWPApplication record by ID",
        "operationId": "get_WWPApplication",
        "parameters": [
          {
            "name": "WWPApplication_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPApplication"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📝 Entities — WWPApplication"
        ],
        "summary": "✏️ Update a WWPApplication record",
        "operationId": "update_WWPApplication",
        "parameters": [
          {
            "name": "WWPApplication_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WWPApplication"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPApplication"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📝 Entities — WWPApplication"
        ],
        "summary": "🗑️ Delete a WWPApplication record",
        "operationId": "delete_WWPApplication",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "WWPApplication_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPApplication/{WWPApplication_id}/restore": {
      "put": {
        "tags": [
          "📝 Entities — WWPApplication"
        ],
        "summary": "♻️ Restore a deleted WWPApplication record",
        "operationId": "restore_WWPApplication",
        "parameters": [
          {
            "name": "WWPApplication_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPApplication"
                }
              }
            }
          }
        }
      }
    },
    "/entities/MarketplaceItem": {
      "get": {
        "tags": [
          "🛍️ Entities — MarketplaceItem"
        ],
        "summary": "📋 List MarketplaceItem records",
        "operationId": "list_MarketplaceItem",
        "description": "Retrieve a list of MarketplaceItem records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MarketplaceItem"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🛍️ Entities — MarketplaceItem"
        ],
        "summary": "✨ Create a MarketplaceItem record",
        "operationId": "create_MarketplaceItem",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MarketplaceItem"
              },
              "example": {
                "title": "Example title",
                "price": 0,
                "seller_email": "Example seller_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MarketplaceItem"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🛍️ Entities — MarketplaceItem"
        ],
        "summary": "⚠️ Delete multiple MarketplaceItem records",
        "operationId": "delete_many_MarketplaceItem",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "title": "Example title"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MarketplaceItem/bulk": {
      "post": {
        "tags": [
          "🛍️ Entities — MarketplaceItem"
        ],
        "summary": "⚡ Bulk create MarketplaceItem records",
        "operationId": "bulk_create_MarketplaceItem",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MarketplaceItem"
                }
              },
              "example": [
                {
                  "title": "Example title",
                  "price": 0,
                  "seller_email": "Example seller_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MarketplaceItem"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🛍️ Entities — MarketplaceItem"
        ],
        "summary": "🔄 Bulk update MarketplaceItem records",
        "operationId": "bulk_update_MarketplaceItem",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MarketplaceItem"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "title": "Example title",
                  "price": 0,
                  "seller_email": "Example seller_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MarketplaceItem"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MarketplaceItem/update-many": {
      "patch": {
        "tags": [
          "🛍️ Entities — MarketplaceItem"
        ],
        "summary": "🧩 Update many MarketplaceItem records by query",
        "operationId": "update_many_MarketplaceItem",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "title": "Example title"
                },
                "data": {
                  "$set": {
                    "title": "Example title"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MarketplaceItem/{MarketplaceItem_id}": {
      "get": {
        "tags": [
          "🛍️ Entities — MarketplaceItem"
        ],
        "summary": "🔍 Get a MarketplaceItem record by ID",
        "operationId": "get_MarketplaceItem",
        "parameters": [
          {
            "name": "MarketplaceItem_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MarketplaceItem"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🛍️ Entities — MarketplaceItem"
        ],
        "summary": "✏️ Update a MarketplaceItem record",
        "operationId": "update_MarketplaceItem",
        "parameters": [
          {
            "name": "MarketplaceItem_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MarketplaceItem"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MarketplaceItem"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🛍️ Entities — MarketplaceItem"
        ],
        "summary": "🗑️ Delete a MarketplaceItem record",
        "operationId": "delete_MarketplaceItem",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "MarketplaceItem_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MarketplaceItem/{MarketplaceItem_id}/restore": {
      "put": {
        "tags": [
          "🛍️ Entities — MarketplaceItem"
        ],
        "summary": "♻️ Restore a deleted MarketplaceItem record",
        "operationId": "restore_MarketplaceItem",
        "parameters": [
          {
            "name": "MarketplaceItem_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MarketplaceItem"
                }
              }
            }
          }
        }
      }
    },
    "/entities/HolyAISubscription": {
      "get": {
        "tags": [
          "✨ Entities — HolyAISubscription"
        ],
        "summary": "📋 List HolyAISubscription records",
        "operationId": "list_HolyAISubscription",
        "description": "Retrieve a list of HolyAISubscription records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/HolyAISubscription"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "✨ Entities — HolyAISubscription"
        ],
        "summary": "✨ Create a HolyAISubscription record",
        "operationId": "create_HolyAISubscription",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/HolyAISubscription"
              },
              "example": {
                "user_email": "Example user_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/HolyAISubscription"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "✨ Entities — HolyAISubscription"
        ],
        "summary": "⚠️ Delete multiple HolyAISubscription records",
        "operationId": "delete_many_HolyAISubscription",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "user_email": "Example user_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/HolyAISubscription/bulk": {
      "post": {
        "tags": [
          "✨ Entities — HolyAISubscription"
        ],
        "summary": "⚡ Bulk create HolyAISubscription records",
        "operationId": "bulk_create_HolyAISubscription",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/HolyAISubscription"
                }
              },
              "example": [
                {
                  "user_email": "Example user_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/HolyAISubscription"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "✨ Entities — HolyAISubscription"
        ],
        "summary": "🔄 Bulk update HolyAISubscription records",
        "operationId": "bulk_update_HolyAISubscription",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/HolyAISubscription"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "user_email": "Example user_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/HolyAISubscription"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/HolyAISubscription/update-many": {
      "patch": {
        "tags": [
          "✨ Entities — HolyAISubscription"
        ],
        "summary": "🧩 Update many HolyAISubscription records by query",
        "operationId": "update_many_HolyAISubscription",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "user_email": "Example user_email"
                },
                "data": {
                  "$set": {
                    "user_email": "Example user_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/HolyAISubscription/{HolyAISubscription_id}": {
      "get": {
        "tags": [
          "✨ Entities — HolyAISubscription"
        ],
        "summary": "🔍 Get a HolyAISubscription record by ID",
        "operationId": "get_HolyAISubscription",
        "parameters": [
          {
            "name": "HolyAISubscription_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/HolyAISubscription"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "✨ Entities — HolyAISubscription"
        ],
        "summary": "✏️ Update a HolyAISubscription record",
        "operationId": "update_HolyAISubscription",
        "parameters": [
          {
            "name": "HolyAISubscription_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/HolyAISubscription"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/HolyAISubscription"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "✨ Entities — HolyAISubscription"
        ],
        "summary": "🗑️ Delete a HolyAISubscription record",
        "operationId": "delete_HolyAISubscription",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "HolyAISubscription_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/HolyAISubscription/{HolyAISubscription_id}/restore": {
      "put": {
        "tags": [
          "✨ Entities — HolyAISubscription"
        ],
        "summary": "♻️ Restore a deleted HolyAISubscription record",
        "operationId": "restore_HolyAISubscription",
        "parameters": [
          {
            "name": "HolyAISubscription_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/HolyAISubscription"
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPCreator": {
      "get": {
        "tags": [
          "👑 Entities — WWPCreator"
        ],
        "summary": "📋 List WWPCreator records",
        "operationId": "list_WWPCreator",
        "description": "Retrieve a list of WWPCreator records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPCreator"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "👑 Entities — WWPCreator"
        ],
        "summary": "✨ Create a WWPCreator record",
        "operationId": "create_WWPCreator",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WWPCreator"
              },
              "example": {
                "creator_email": "Example creator_email",
                "creator_name": "Example creator_name"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPCreator"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "👑 Entities — WWPCreator"
        ],
        "summary": "⚠️ Delete multiple WWPCreator records",
        "operationId": "delete_many_WWPCreator",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "creator_email": "Example creator_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPCreator/bulk": {
      "post": {
        "tags": [
          "👑 Entities — WWPCreator"
        ],
        "summary": "⚡ Bulk create WWPCreator records",
        "operationId": "bulk_create_WWPCreator",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/WWPCreator"
                }
              },
              "example": [
                {
                  "creator_email": "Example creator_email",
                  "creator_name": "Example creator_name"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPCreator"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "👑 Entities — WWPCreator"
        ],
        "summary": "🔄 Bulk update WWPCreator records",
        "operationId": "bulk_update_WWPCreator",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/WWPCreator"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "creator_email": "Example creator_email",
                  "creator_name": "Example creator_name"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPCreator"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPCreator/update-many": {
      "patch": {
        "tags": [
          "👑 Entities — WWPCreator"
        ],
        "summary": "🧩 Update many WWPCreator records by query",
        "operationId": "update_many_WWPCreator",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "creator_email": "Example creator_email"
                },
                "data": {
                  "$set": {
                    "creator_email": "Example creator_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPCreator/{WWPCreator_id}": {
      "get": {
        "tags": [
          "👑 Entities — WWPCreator"
        ],
        "summary": "🔍 Get a WWPCreator record by ID",
        "operationId": "get_WWPCreator",
        "parameters": [
          {
            "name": "WWPCreator_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPCreator"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "👑 Entities — WWPCreator"
        ],
        "summary": "✏️ Update a WWPCreator record",
        "operationId": "update_WWPCreator",
        "parameters": [
          {
            "name": "WWPCreator_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WWPCreator"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPCreator"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "👑 Entities — WWPCreator"
        ],
        "summary": "🗑️ Delete a WWPCreator record",
        "operationId": "delete_WWPCreator",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "WWPCreator_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPCreator/{WWPCreator_id}/restore": {
      "put": {
        "tags": [
          "👑 Entities — WWPCreator"
        ],
        "summary": "♻️ Restore a deleted WWPCreator record",
        "operationId": "restore_WWPCreator",
        "parameters": [
          {
            "name": "WWPCreator_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPCreator"
                }
              }
            }
          }
        }
      }
    },
    "/entities/Report": {
      "get": {
        "tags": [
          "🚩 Entities — Report"
        ],
        "summary": "📋 List Report records",
        "operationId": "list_Report",
        "description": "Retrieve a list of Report records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Report"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🚩 Entities — Report"
        ],
        "summary": "✨ Create a Report record",
        "operationId": "create_Report",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Report"
              },
              "example": {
                "content_type": "post",
                "reported_by_email": "Example reported_by_email",
                "reason": "spam"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Report"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🚩 Entities — Report"
        ],
        "summary": "⚠️ Delete multiple Report records",
        "operationId": "delete_many_Report",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "content_type": "post"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Report/bulk": {
      "post": {
        "tags": [
          "🚩 Entities — Report"
        ],
        "summary": "⚡ Bulk create Report records",
        "operationId": "bulk_create_Report",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Report"
                }
              },
              "example": [
                {
                  "content_type": "post",
                  "reported_by_email": "Example reported_by_email",
                  "reason": "spam"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Report"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🚩 Entities — Report"
        ],
        "summary": "🔄 Bulk update Report records",
        "operationId": "bulk_update_Report",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Report"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "content_type": "post",
                  "reported_by_email": "Example reported_by_email",
                  "reason": "spam"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Report"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Report/update-many": {
      "patch": {
        "tags": [
          "🚩 Entities — Report"
        ],
        "summary": "🧩 Update many Report records by query",
        "operationId": "update_many_Report",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "content_type": "post"
                },
                "data": {
                  "$set": {
                    "content_type": "post"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Report/{Report_id}": {
      "get": {
        "tags": [
          "🚩 Entities — Report"
        ],
        "summary": "🔍 Get a Report record by ID",
        "operationId": "get_Report",
        "parameters": [
          {
            "name": "Report_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Report"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🚩 Entities — Report"
        ],
        "summary": "✏️ Update a Report record",
        "operationId": "update_Report",
        "parameters": [
          {
            "name": "Report_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Report"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Report"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🚩 Entities — Report"
        ],
        "summary": "🗑️ Delete a Report record",
        "operationId": "delete_Report",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "Report_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Report/{Report_id}/restore": {
      "put": {
        "tags": [
          "🚩 Entities — Report"
        ],
        "summary": "♻️ Restore a deleted Report record",
        "operationId": "restore_Report",
        "parameters": [
          {
            "name": "Report_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Report"
                }
              }
            }
          }
        }
      }
    },
    "/entities/MarketplaceSettings": {
      "get": {
        "tags": [
          "⚙️ Entities — MarketplaceSettings"
        ],
        "summary": "📋 List MarketplaceSettings records",
        "operationId": "list_MarketplaceSettings",
        "description": "Retrieve a list of MarketplaceSettings records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MarketplaceSettings"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "⚙️ Entities — MarketplaceSettings"
        ],
        "summary": "✨ Create a MarketplaceSettings record",
        "operationId": "create_MarketplaceSettings",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MarketplaceSettings"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MarketplaceSettings"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "⚙️ Entities — MarketplaceSettings"
        ],
        "summary": "⚠️ Delete multiple MarketplaceSettings records",
        "operationId": "delete_many_MarketplaceSettings",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MarketplaceSettings/bulk": {
      "post": {
        "tags": [
          "⚙️ Entities — MarketplaceSettings"
        ],
        "summary": "⚡ Bulk create MarketplaceSettings records",
        "operationId": "bulk_create_MarketplaceSettings",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MarketplaceSettings"
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MarketplaceSettings"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "⚙️ Entities — MarketplaceSettings"
        ],
        "summary": "🔄 Bulk update MarketplaceSettings records",
        "operationId": "bulk_update_MarketplaceSettings",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MarketplaceSettings"
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MarketplaceSettings"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MarketplaceSettings/update-many": {
      "patch": {
        "tags": [
          "⚙️ Entities — MarketplaceSettings"
        ],
        "summary": "🧩 Update many MarketplaceSettings records by query",
        "operationId": "update_many_MarketplaceSettings",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MarketplaceSettings/{MarketplaceSettings_id}": {
      "get": {
        "tags": [
          "⚙️ Entities — MarketplaceSettings"
        ],
        "summary": "🔍 Get a MarketplaceSettings record by ID",
        "operationId": "get_MarketplaceSettings",
        "parameters": [
          {
            "name": "MarketplaceSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MarketplaceSettings"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "⚙️ Entities — MarketplaceSettings"
        ],
        "summary": "✏️ Update a MarketplaceSettings record",
        "operationId": "update_MarketplaceSettings",
        "parameters": [
          {
            "name": "MarketplaceSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MarketplaceSettings"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MarketplaceSettings"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "⚙️ Entities — MarketplaceSettings"
        ],
        "summary": "🗑️ Delete a MarketplaceSettings record",
        "operationId": "delete_MarketplaceSettings",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "MarketplaceSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MarketplaceSettings/{MarketplaceSettings_id}/restore": {
      "put": {
        "tags": [
          "⚙️ Entities — MarketplaceSettings"
        ],
        "summary": "♻️ Restore a deleted MarketplaceSettings record",
        "operationId": "restore_MarketplaceSettings",
        "parameters": [
          {
            "name": "MarketplaceSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MarketplaceSettings"
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPPost": {
      "get": {
        "tags": [
          "📸 Entities — WWPPost"
        ],
        "summary": "📋 List WWPPost records",
        "operationId": "list_WWPPost",
        "description": "Retrieve a list of WWPPost records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPPost"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📸 Entities — WWPPost"
        ],
        "summary": "✨ Create a WWPPost record",
        "operationId": "create_WWPPost",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WWPPost"
              },
              "example": {
                "creator_email": "Example creator_email",
                "creator_name": "Example creator_name",
                "media_uri": "Example media_uri"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPPost"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📸 Entities — WWPPost"
        ],
        "summary": "⚠️ Delete multiple WWPPost records",
        "operationId": "delete_many_WWPPost",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "creator_email": "Example creator_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPPost/bulk": {
      "post": {
        "tags": [
          "📸 Entities — WWPPost"
        ],
        "summary": "⚡ Bulk create WWPPost records",
        "operationId": "bulk_create_WWPPost",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/WWPPost"
                }
              },
              "example": [
                {
                  "creator_email": "Example creator_email",
                  "creator_name": "Example creator_name",
                  "media_uri": "Example media_uri"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPPost"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📸 Entities — WWPPost"
        ],
        "summary": "🔄 Bulk update WWPPost records",
        "operationId": "bulk_update_WWPPost",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/WWPPost"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "creator_email": "Example creator_email",
                  "creator_name": "Example creator_name",
                  "media_uri": "Example media_uri"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPPost"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPPost/update-many": {
      "patch": {
        "tags": [
          "📸 Entities — WWPPost"
        ],
        "summary": "🧩 Update many WWPPost records by query",
        "operationId": "update_many_WWPPost",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "creator_email": "Example creator_email"
                },
                "data": {
                  "$set": {
                    "creator_email": "Example creator_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPPost/{WWPPost_id}": {
      "get": {
        "tags": [
          "📸 Entities — WWPPost"
        ],
        "summary": "🔍 Get a WWPPost record by ID",
        "operationId": "get_WWPPost",
        "parameters": [
          {
            "name": "WWPPost_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPPost"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📸 Entities — WWPPost"
        ],
        "summary": "✏️ Update a WWPPost record",
        "operationId": "update_WWPPost",
        "parameters": [
          {
            "name": "WWPPost_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WWPPost"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPPost"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📸 Entities — WWPPost"
        ],
        "summary": "🗑️ Delete a WWPPost record",
        "operationId": "delete_WWPPost",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "WWPPost_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPPost/{WWPPost_id}/restore": {
      "put": {
        "tags": [
          "📸 Entities — WWPPost"
        ],
        "summary": "♻️ Restore a deleted WWPPost record",
        "operationId": "restore_WWPPost",
        "parameters": [
          {
            "name": "WWPPost_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPPost"
                }
              }
            }
          }
        }
      }
    },
    "/entities/RevenuePool": {
      "get": {
        "tags": [
          "💰 Entities — RevenuePool"
        ],
        "summary": "📋 List RevenuePool records",
        "operationId": "list_RevenuePool",
        "description": "Retrieve a list of RevenuePool records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/RevenuePool"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "💰 Entities — RevenuePool"
        ],
        "summary": "✨ Create a RevenuePool record",
        "operationId": "create_RevenuePool",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/RevenuePool"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/RevenuePool"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💰 Entities — RevenuePool"
        ],
        "summary": "⚠️ Delete multiple RevenuePool records",
        "operationId": "delete_many_RevenuePool",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/RevenuePool/bulk": {
      "post": {
        "tags": [
          "💰 Entities — RevenuePool"
        ],
        "summary": "⚡ Bulk create RevenuePool records",
        "operationId": "bulk_create_RevenuePool",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/RevenuePool"
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/RevenuePool"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💰 Entities — RevenuePool"
        ],
        "summary": "🔄 Bulk update RevenuePool records",
        "operationId": "bulk_update_RevenuePool",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/RevenuePool"
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/RevenuePool"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/RevenuePool/update-many": {
      "patch": {
        "tags": [
          "💰 Entities — RevenuePool"
        ],
        "summary": "🧩 Update many RevenuePool records by query",
        "operationId": "update_many_RevenuePool",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/RevenuePool/{RevenuePool_id}": {
      "get": {
        "tags": [
          "💰 Entities — RevenuePool"
        ],
        "summary": "🔍 Get a RevenuePool record by ID",
        "operationId": "get_RevenuePool",
        "parameters": [
          {
            "name": "RevenuePool_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/RevenuePool"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💰 Entities — RevenuePool"
        ],
        "summary": "✏️ Update a RevenuePool record",
        "operationId": "update_RevenuePool",
        "parameters": [
          {
            "name": "RevenuePool_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/RevenuePool"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/RevenuePool"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💰 Entities — RevenuePool"
        ],
        "summary": "🗑️ Delete a RevenuePool record",
        "operationId": "delete_RevenuePool",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "RevenuePool_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/RevenuePool/{RevenuePool_id}/restore": {
      "put": {
        "tags": [
          "💰 Entities — RevenuePool"
        ],
        "summary": "♻️ Restore a deleted RevenuePool record",
        "operationId": "restore_RevenuePool",
        "parameters": [
          {
            "name": "RevenuePool_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/RevenuePool"
                }
              }
            }
          }
        }
      }
    },
    "/entities/JobApplication": {
      "get": {
        "tags": [
          "📄 Entities — JobApplication"
        ],
        "summary": "📋 List JobApplication records",
        "operationId": "list_JobApplication",
        "description": "Retrieve a list of JobApplication records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/JobApplication"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📄 Entities — JobApplication"
        ],
        "summary": "✨ Create a JobApplication record",
        "operationId": "create_JobApplication",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/JobApplication"
              },
              "example": {
                "job_id": "Example job_id",
                "job_title": "Example job_title",
                "full_legal_name": "Example full_legal_name",
                "applicant_email": "Example applicant_email",
                "applicant_phone": "Example applicant_phone"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/JobApplication"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📄 Entities — JobApplication"
        ],
        "summary": "⚠️ Delete multiple JobApplication records",
        "operationId": "delete_many_JobApplication",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "job_id": "Example job_id"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/JobApplication/bulk": {
      "post": {
        "tags": [
          "📄 Entities — JobApplication"
        ],
        "summary": "⚡ Bulk create JobApplication records",
        "operationId": "bulk_create_JobApplication",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/JobApplication"
                }
              },
              "example": [
                {
                  "job_id": "Example job_id",
                  "job_title": "Example job_title",
                  "full_legal_name": "Example full_legal_name",
                  "applicant_email": "Example applicant_email",
                  "applicant_phone": "Example applicant_phone"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/JobApplication"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📄 Entities — JobApplication"
        ],
        "summary": "🔄 Bulk update JobApplication records",
        "operationId": "bulk_update_JobApplication",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/JobApplication"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "job_id": "Example job_id",
                  "job_title": "Example job_title",
                  "full_legal_name": "Example full_legal_name",
                  "applicant_email": "Example applicant_email",
                  "applicant_phone": "Example applicant_phone"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/JobApplication"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/JobApplication/update-many": {
      "patch": {
        "tags": [
          "📄 Entities — JobApplication"
        ],
        "summary": "🧩 Update many JobApplication records by query",
        "operationId": "update_many_JobApplication",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "job_id": "Example job_id"
                },
                "data": {
                  "$set": {
                    "job_id": "Example job_id"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/JobApplication/{JobApplication_id}": {
      "get": {
        "tags": [
          "📄 Entities — JobApplication"
        ],
        "summary": "🔍 Get a JobApplication record by ID",
        "operationId": "get_JobApplication",
        "parameters": [
          {
            "name": "JobApplication_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/JobApplication"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📄 Entities — JobApplication"
        ],
        "summary": "✏️ Update a JobApplication record",
        "operationId": "update_JobApplication",
        "parameters": [
          {
            "name": "JobApplication_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/JobApplication"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/JobApplication"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📄 Entities — JobApplication"
        ],
        "summary": "🗑️ Delete a JobApplication record",
        "operationId": "delete_JobApplication",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "JobApplication_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/JobApplication/{JobApplication_id}/restore": {
      "put": {
        "tags": [
          "📄 Entities — JobApplication"
        ],
        "summary": "♻️ Restore a deleted JobApplication record",
        "operationId": "restore_JobApplication",
        "parameters": [
          {
            "name": "JobApplication_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/JobApplication"
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPProfile": {
      "get": {
        "tags": [
          "🌟 Entities — WWPProfile"
        ],
        "summary": "📋 List WWPProfile records",
        "operationId": "list_WWPProfile",
        "description": "Retrieve a list of WWPProfile records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPProfile"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🌟 Entities — WWPProfile"
        ],
        "summary": "✨ Create a WWPProfile record",
        "operationId": "create_WWPProfile",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WWPProfile"
              },
              "example": {
                "creator_email": "Example creator_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPProfile"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🌟 Entities — WWPProfile"
        ],
        "summary": "⚠️ Delete multiple WWPProfile records",
        "operationId": "delete_many_WWPProfile",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "creator_email": "Example creator_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPProfile/bulk": {
      "post": {
        "tags": [
          "🌟 Entities — WWPProfile"
        ],
        "summary": "⚡ Bulk create WWPProfile records",
        "operationId": "bulk_create_WWPProfile",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/WWPProfile"
                }
              },
              "example": [
                {
                  "creator_email": "Example creator_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPProfile"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🌟 Entities — WWPProfile"
        ],
        "summary": "🔄 Bulk update WWPProfile records",
        "operationId": "bulk_update_WWPProfile",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/WWPProfile"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "creator_email": "Example creator_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPProfile"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPProfile/update-many": {
      "patch": {
        "tags": [
          "🌟 Entities — WWPProfile"
        ],
        "summary": "🧩 Update many WWPProfile records by query",
        "operationId": "update_many_WWPProfile",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "creator_email": "Example creator_email"
                },
                "data": {
                  "$set": {
                    "creator_email": "Example creator_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPProfile/{WWPProfile_id}": {
      "get": {
        "tags": [
          "🌟 Entities — WWPProfile"
        ],
        "summary": "🔍 Get a WWPProfile record by ID",
        "operationId": "get_WWPProfile",
        "parameters": [
          {
            "name": "WWPProfile_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPProfile"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🌟 Entities — WWPProfile"
        ],
        "summary": "✏️ Update a WWPProfile record",
        "operationId": "update_WWPProfile",
        "parameters": [
          {
            "name": "WWPProfile_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WWPProfile"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPProfile"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🌟 Entities — WWPProfile"
        ],
        "summary": "🗑️ Delete a WWPProfile record",
        "operationId": "delete_WWPProfile",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "WWPProfile_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPProfile/{WWPProfile_id}/restore": {
      "put": {
        "tags": [
          "🌟 Entities — WWPProfile"
        ],
        "summary": "♻️ Restore a deleted WWPProfile record",
        "operationId": "restore_WWPProfile",
        "parameters": [
          {
            "name": "WWPProfile_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPProfile"
                }
              }
            }
          }
        }
      }
    },
    "/entities/Post": {
      "get": {
        "tags": [
          "📰 Entities — Post"
        ],
        "summary": "📋 List Post records",
        "operationId": "list_Post",
        "description": "Retrieve a list of Post records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Post"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📰 Entities — Post"
        ],
        "summary": "✨ Create a Post record",
        "operationId": "create_Post",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Post"
              },
              "example": {
                "content": "Example content",
                "author_email": "Example author_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Post"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📰 Entities — Post"
        ],
        "summary": "⚠️ Delete multiple Post records",
        "operationId": "delete_many_Post",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "content": "Example content"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Post/bulk": {
      "post": {
        "tags": [
          "📰 Entities — Post"
        ],
        "summary": "⚡ Bulk create Post records",
        "operationId": "bulk_create_Post",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Post"
                }
              },
              "example": [
                {
                  "content": "Example content",
                  "author_email": "Example author_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Post"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📰 Entities — Post"
        ],
        "summary": "🔄 Bulk update Post records",
        "operationId": "bulk_update_Post",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Post"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "content": "Example content",
                  "author_email": "Example author_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Post"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Post/update-many": {
      "patch": {
        "tags": [
          "📰 Entities — Post"
        ],
        "summary": "🧩 Update many Post records by query",
        "operationId": "update_many_Post",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "content": "Example content"
                },
                "data": {
                  "$set": {
                    "content": "Example content"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Post/{Post_id}": {
      "get": {
        "tags": [
          "📰 Entities — Post"
        ],
        "summary": "🔍 Get a Post record by ID",
        "operationId": "get_Post",
        "parameters": [
          {
            "name": "Post_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Post"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📰 Entities — Post"
        ],
        "summary": "✏️ Update a Post record",
        "operationId": "update_Post",
        "parameters": [
          {
            "name": "Post_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Post"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Post"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📰 Entities — Post"
        ],
        "summary": "🗑️ Delete a Post record",
        "operationId": "delete_Post",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "Post_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Post/{Post_id}/restore": {
      "put": {
        "tags": [
          "📰 Entities — Post"
        ],
        "summary": "♻️ Restore a deleted Post record",
        "operationId": "restore_Post",
        "parameters": [
          {
            "name": "Post_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Post"
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultShare": {
      "get": {
        "tags": [
          "🔗 Entities — VaultShare"
        ],
        "summary": "📋 List VaultShare records",
        "operationId": "list_VaultShare",
        "description": "Retrieve a list of VaultShare records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VaultShare"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🔗 Entities — VaultShare"
        ],
        "summary": "✨ Create a VaultShare record",
        "operationId": "create_VaultShare",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VaultShare"
              },
              "example": {
                "file_id": "Example file_id",
                "owner_email": "Example owner_email",
                "viewer_email": "Example viewer_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VaultShare"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🔗 Entities — VaultShare"
        ],
        "summary": "⚠️ Delete multiple VaultShare records",
        "operationId": "delete_many_VaultShare",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "file_id": "Example file_id"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultShare/bulk": {
      "post": {
        "tags": [
          "🔗 Entities — VaultShare"
        ],
        "summary": "⚡ Bulk create VaultShare records",
        "operationId": "bulk_create_VaultShare",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/VaultShare"
                }
              },
              "example": [
                {
                  "file_id": "Example file_id",
                  "owner_email": "Example owner_email",
                  "viewer_email": "Example viewer_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VaultShare"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🔗 Entities — VaultShare"
        ],
        "summary": "🔄 Bulk update VaultShare records",
        "operationId": "bulk_update_VaultShare",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/VaultShare"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "file_id": "Example file_id",
                  "owner_email": "Example owner_email",
                  "viewer_email": "Example viewer_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VaultShare"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultShare/update-many": {
      "patch": {
        "tags": [
          "🔗 Entities — VaultShare"
        ],
        "summary": "🧩 Update many VaultShare records by query",
        "operationId": "update_many_VaultShare",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "file_id": "Example file_id"
                },
                "data": {
                  "$set": {
                    "file_id": "Example file_id"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultShare/{VaultShare_id}": {
      "get": {
        "tags": [
          "🔗 Entities — VaultShare"
        ],
        "summary": "🔍 Get a VaultShare record by ID",
        "operationId": "get_VaultShare",
        "parameters": [
          {
            "name": "VaultShare_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VaultShare"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🔗 Entities — VaultShare"
        ],
        "summary": "✏️ Update a VaultShare record",
        "operationId": "update_VaultShare",
        "parameters": [
          {
            "name": "VaultShare_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VaultShare"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VaultShare"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🔗 Entities — VaultShare"
        ],
        "summary": "🗑️ Delete a VaultShare record",
        "operationId": "delete_VaultShare",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "VaultShare_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultShare/{VaultShare_id}/restore": {
      "put": {
        "tags": [
          "🔗 Entities — VaultShare"
        ],
        "summary": "♻️ Restore a deleted VaultShare record",
        "operationId": "restore_VaultShare",
        "parameters": [
          {
            "name": "VaultShare_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VaultShare"
                }
              }
            }
          }
        }
      }
    },
    "/entities/ArtistProfile": {
      "get": {
        "tags": [
          "🎤 Entities — ArtistProfile"
        ],
        "summary": "📋 List ArtistProfile records",
        "operationId": "list_ArtistProfile",
        "description": "Retrieve a list of ArtistProfile records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ArtistProfile"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🎤 Entities — ArtistProfile"
        ],
        "summary": "✨ Create a ArtistProfile record",
        "operationId": "create_ArtistProfile",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ArtistProfile"
              },
              "example": {
                "email": "Example email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ArtistProfile"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎤 Entities — ArtistProfile"
        ],
        "summary": "⚠️ Delete multiple ArtistProfile records",
        "operationId": "delete_many_ArtistProfile",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "email": "Example email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/ArtistProfile/bulk": {
      "post": {
        "tags": [
          "🎤 Entities — ArtistProfile"
        ],
        "summary": "⚡ Bulk create ArtistProfile records",
        "operationId": "bulk_create_ArtistProfile",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/ArtistProfile"
                }
              },
              "example": [
                {
                  "email": "Example email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ArtistProfile"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎤 Entities — ArtistProfile"
        ],
        "summary": "🔄 Bulk update ArtistProfile records",
        "operationId": "bulk_update_ArtistProfile",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/ArtistProfile"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "email": "Example email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ArtistProfile"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/ArtistProfile/update-many": {
      "patch": {
        "tags": [
          "🎤 Entities — ArtistProfile"
        ],
        "summary": "🧩 Update many ArtistProfile records by query",
        "operationId": "update_many_ArtistProfile",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "email": "Example email"
                },
                "data": {
                  "$set": {
                    "email": "Example email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/ArtistProfile/{ArtistProfile_id}": {
      "get": {
        "tags": [
          "🎤 Entities — ArtistProfile"
        ],
        "summary": "🔍 Get a ArtistProfile record by ID",
        "operationId": "get_ArtistProfile",
        "parameters": [
          {
            "name": "ArtistProfile_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ArtistProfile"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎤 Entities — ArtistProfile"
        ],
        "summary": "✏️ Update a ArtistProfile record",
        "operationId": "update_ArtistProfile",
        "parameters": [
          {
            "name": "ArtistProfile_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ArtistProfile"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ArtistProfile"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎤 Entities — ArtistProfile"
        ],
        "summary": "🗑️ Delete a ArtistProfile record",
        "operationId": "delete_ArtistProfile",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "ArtistProfile_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/ArtistProfile/{ArtistProfile_id}/restore": {
      "put": {
        "tags": [
          "🎤 Entities — ArtistProfile"
        ],
        "summary": "♻️ Restore a deleted ArtistProfile record",
        "operationId": "restore_ArtistProfile",
        "parameters": [
          {
            "name": "ArtistProfile_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ArtistProfile"
                }
              }
            }
          }
        }
      }
    },
    "/entities/HolyAIConversation": {
      "get": {
        "tags": [
          "🙏 Entities — HolyAIConversation"
        ],
        "summary": "📋 List HolyAIConversation records",
        "operationId": "list_HolyAIConversation",
        "description": "Retrieve a list of HolyAIConversation records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/HolyAIConversation"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🙏 Entities — HolyAIConversation"
        ],
        "summary": "✨ Create a HolyAIConversation record",
        "operationId": "create_HolyAIConversation",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/HolyAIConversation"
              },
              "example": {
                "user_email": "Example user_email",
                "question": "Example question",
                "answer": "Example answer"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/HolyAIConversation"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🙏 Entities — HolyAIConversation"
        ],
        "summary": "⚠️ Delete multiple HolyAIConversation records",
        "operationId": "delete_many_HolyAIConversation",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "user_email": "Example user_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/HolyAIConversation/bulk": {
      "post": {
        "tags": [
          "🙏 Entities — HolyAIConversation"
        ],
        "summary": "⚡ Bulk create HolyAIConversation records",
        "operationId": "bulk_create_HolyAIConversation",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/HolyAIConversation"
                }
              },
              "example": [
                {
                  "user_email": "Example user_email",
                  "question": "Example question",
                  "answer": "Example answer"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/HolyAIConversation"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🙏 Entities — HolyAIConversation"
        ],
        "summary": "🔄 Bulk update HolyAIConversation records",
        "operationId": "bulk_update_HolyAIConversation",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/HolyAIConversation"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "user_email": "Example user_email",
                  "question": "Example question",
                  "answer": "Example answer"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/HolyAIConversation"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/HolyAIConversation/update-many": {
      "patch": {
        "tags": [
          "🙏 Entities — HolyAIConversation"
        ],
        "summary": "🧩 Update many HolyAIConversation records by query",
        "operationId": "update_many_HolyAIConversation",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "user_email": "Example user_email"
                },
                "data": {
                  "$set": {
                    "user_email": "Example user_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/HolyAIConversation/{HolyAIConversation_id}": {
      "get": {
        "tags": [
          "🙏 Entities — HolyAIConversation"
        ],
        "summary": "🔍 Get a HolyAIConversation record by ID",
        "operationId": "get_HolyAIConversation",
        "parameters": [
          {
            "name": "HolyAIConversation_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/HolyAIConversation"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🙏 Entities — HolyAIConversation"
        ],
        "summary": "✏️ Update a HolyAIConversation record",
        "operationId": "update_HolyAIConversation",
        "parameters": [
          {
            "name": "HolyAIConversation_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/HolyAIConversation"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/HolyAIConversation"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🙏 Entities — HolyAIConversation"
        ],
        "summary": "🗑️ Delete a HolyAIConversation record",
        "operationId": "delete_HolyAIConversation",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "HolyAIConversation_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/HolyAIConversation/{HolyAIConversation_id}/restore": {
      "put": {
        "tags": [
          "🙏 Entities — HolyAIConversation"
        ],
        "summary": "♻️ Restore a deleted HolyAIConversation record",
        "operationId": "restore_HolyAIConversation",
        "parameters": [
          {
            "name": "HolyAIConversation_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/HolyAIConversation"
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPSubscription": {
      "get": {
        "tags": [
          "💎 Entities — WWPSubscription"
        ],
        "summary": "📋 List WWPSubscription records",
        "operationId": "list_WWPSubscription",
        "description": "Retrieve a list of WWPSubscription records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPSubscription"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "💎 Entities — WWPSubscription"
        ],
        "summary": "✨ Create a WWPSubscription record",
        "operationId": "create_WWPSubscription",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WWPSubscription"
              },
              "example": {
                "creator_email": "Example creator_email",
                "subscriber_email": "Example subscriber_email",
                "amount": 0
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPSubscription"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💎 Entities — WWPSubscription"
        ],
        "summary": "⚠️ Delete multiple WWPSubscription records",
        "operationId": "delete_many_WWPSubscription",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "creator_email": "Example creator_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPSubscription/bulk": {
      "post": {
        "tags": [
          "💎 Entities — WWPSubscription"
        ],
        "summary": "⚡ Bulk create WWPSubscription records",
        "operationId": "bulk_create_WWPSubscription",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/WWPSubscription"
                }
              },
              "example": [
                {
                  "creator_email": "Example creator_email",
                  "subscriber_email": "Example subscriber_email",
                  "amount": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPSubscription"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💎 Entities — WWPSubscription"
        ],
        "summary": "🔄 Bulk update WWPSubscription records",
        "operationId": "bulk_update_WWPSubscription",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/WWPSubscription"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "creator_email": "Example creator_email",
                  "subscriber_email": "Example subscriber_email",
                  "amount": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPSubscription"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPSubscription/update-many": {
      "patch": {
        "tags": [
          "💎 Entities — WWPSubscription"
        ],
        "summary": "🧩 Update many WWPSubscription records by query",
        "operationId": "update_many_WWPSubscription",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "creator_email": "Example creator_email"
                },
                "data": {
                  "$set": {
                    "creator_email": "Example creator_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPSubscription/{WWPSubscription_id}": {
      "get": {
        "tags": [
          "💎 Entities — WWPSubscription"
        ],
        "summary": "🔍 Get a WWPSubscription record by ID",
        "operationId": "get_WWPSubscription",
        "parameters": [
          {
            "name": "WWPSubscription_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPSubscription"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💎 Entities — WWPSubscription"
        ],
        "summary": "✏️ Update a WWPSubscription record",
        "operationId": "update_WWPSubscription",
        "parameters": [
          {
            "name": "WWPSubscription_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WWPSubscription"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPSubscription"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💎 Entities — WWPSubscription"
        ],
        "summary": "🗑️ Delete a WWPSubscription record",
        "operationId": "delete_WWPSubscription",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "WWPSubscription_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPSubscription/{WWPSubscription_id}/restore": {
      "put": {
        "tags": [
          "💎 Entities — WWPSubscription"
        ],
        "summary": "♻️ Restore a deleted WWPSubscription record",
        "operationId": "restore_WWPSubscription",
        "parameters": [
          {
            "name": "WWPSubscription_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPSubscription"
                }
              }
            }
          }
        }
      }
    },
    "/entities/Event": {
      "get": {
        "tags": [
          "🎉 Entities — Event"
        ],
        "summary": "📋 List Event records",
        "operationId": "list_Event",
        "description": "Retrieve a list of Event records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Event"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🎉 Entities — Event"
        ],
        "summary": "✨ Create a Event record",
        "operationId": "create_Event",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Event"
              },
              "example": {
                "title": "Example title",
                "event_date": "Example event_date",
                "event_time": "Example event_time",
                "host_email": "Example host_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Event"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎉 Entities — Event"
        ],
        "summary": "⚠️ Delete multiple Event records",
        "operationId": "delete_many_Event",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "title": "Example title"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Event/bulk": {
      "post": {
        "tags": [
          "🎉 Entities — Event"
        ],
        "summary": "⚡ Bulk create Event records",
        "operationId": "bulk_create_Event",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Event"
                }
              },
              "example": [
                {
                  "title": "Example title",
                  "event_date": "Example event_date",
                  "event_time": "Example event_time",
                  "host_email": "Example host_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Event"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎉 Entities — Event"
        ],
        "summary": "🔄 Bulk update Event records",
        "operationId": "bulk_update_Event",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Event"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "title": "Example title",
                  "event_date": "Example event_date",
                  "event_time": "Example event_time",
                  "host_email": "Example host_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Event"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Event/update-many": {
      "patch": {
        "tags": [
          "🎉 Entities — Event"
        ],
        "summary": "🧩 Update many Event records by query",
        "operationId": "update_many_Event",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "title": "Example title"
                },
                "data": {
                  "$set": {
                    "title": "Example title"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Event/{Event_id}": {
      "get": {
        "tags": [
          "🎉 Entities — Event"
        ],
        "summary": "🔍 Get a Event record by ID",
        "operationId": "get_Event",
        "parameters": [
          {
            "name": "Event_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Event"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎉 Entities — Event"
        ],
        "summary": "✏️ Update a Event record",
        "operationId": "update_Event",
        "parameters": [
          {
            "name": "Event_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Event"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Event"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎉 Entities — Event"
        ],
        "summary": "🗑️ Delete a Event record",
        "operationId": "delete_Event",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "Event_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Event/{Event_id}/restore": {
      "put": {
        "tags": [
          "🎉 Entities — Event"
        ],
        "summary": "♻️ Restore a deleted Event record",
        "operationId": "restore_Event",
        "parameters": [
          {
            "name": "Event_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Event"
                }
              }
            }
          }
        }
      }
    },
    "/entities/Withdrawal": {
      "get": {
        "tags": [
          "💸 Entities — Withdrawal"
        ],
        "summary": "📋 List Withdrawal records",
        "operationId": "list_Withdrawal",
        "description": "Retrieve a list of Withdrawal records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Withdrawal"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "💸 Entities — Withdrawal"
        ],
        "summary": "✨ Create a Withdrawal record",
        "operationId": "create_Withdrawal",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Withdrawal"
              },
              "example": {
                "artist_email": "Example artist_email",
                "amount": 0
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Withdrawal"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💸 Entities — Withdrawal"
        ],
        "summary": "⚠️ Delete multiple Withdrawal records",
        "operationId": "delete_many_Withdrawal",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "artist_email": "Example artist_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Withdrawal/bulk": {
      "post": {
        "tags": [
          "💸 Entities — Withdrawal"
        ],
        "summary": "⚡ Bulk create Withdrawal records",
        "operationId": "bulk_create_Withdrawal",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Withdrawal"
                }
              },
              "example": [
                {
                  "artist_email": "Example artist_email",
                  "amount": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Withdrawal"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💸 Entities — Withdrawal"
        ],
        "summary": "🔄 Bulk update Withdrawal records",
        "operationId": "bulk_update_Withdrawal",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Withdrawal"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "artist_email": "Example artist_email",
                  "amount": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Withdrawal"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Withdrawal/update-many": {
      "patch": {
        "tags": [
          "💸 Entities — Withdrawal"
        ],
        "summary": "🧩 Update many Withdrawal records by query",
        "operationId": "update_many_Withdrawal",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "artist_email": "Example artist_email"
                },
                "data": {
                  "$set": {
                    "artist_email": "Example artist_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Withdrawal/{Withdrawal_id}": {
      "get": {
        "tags": [
          "💸 Entities — Withdrawal"
        ],
        "summary": "🔍 Get a Withdrawal record by ID",
        "operationId": "get_Withdrawal",
        "parameters": [
          {
            "name": "Withdrawal_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Withdrawal"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💸 Entities — Withdrawal"
        ],
        "summary": "✏️ Update a Withdrawal record",
        "operationId": "update_Withdrawal",
        "parameters": [
          {
            "name": "Withdrawal_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Withdrawal"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Withdrawal"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💸 Entities — Withdrawal"
        ],
        "summary": "🗑️ Delete a Withdrawal record",
        "operationId": "delete_Withdrawal",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "Withdrawal_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Withdrawal/{Withdrawal_id}/restore": {
      "put": {
        "tags": [
          "💸 Entities — Withdrawal"
        ],
        "summary": "♻️ Restore a deleted Withdrawal record",
        "operationId": "restore_Withdrawal",
        "parameters": [
          {
            "name": "Withdrawal_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Withdrawal"
                }
              }
            }
          }
        }
      }
    },
    "/entities/CarServiceAppointment": {
      "get": {
        "tags": [
          "🚗 Entities — CarServiceAppointment"
        ],
        "summary": "📋 List CarServiceAppointment records",
        "operationId": "list_CarServiceAppointment",
        "description": "Retrieve a list of CarServiceAppointment records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/CarServiceAppointment"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🚗 Entities — CarServiceAppointment"
        ],
        "summary": "✨ Create a CarServiceAppointment record",
        "operationId": "create_CarServiceAppointment",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CarServiceAppointment"
              },
              "example": {
                "customer_name": "Example customer_name",
                "customer_email": "Example customer_email",
                "customer_phone": "Example customer_phone",
                "car_make": "Example car_make",
                "car_model": "Example car_model",
                "car_year": "Example car_year",
                "service_type": "oil_change",
                "appointment_date": "Example appointment_date",
                "appointment_time": "Example appointment_time"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CarServiceAppointment"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🚗 Entities — CarServiceAppointment"
        ],
        "summary": "⚠️ Delete multiple CarServiceAppointment records",
        "operationId": "delete_many_CarServiceAppointment",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "customer_name": "Example customer_name"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/CarServiceAppointment/bulk": {
      "post": {
        "tags": [
          "🚗 Entities — CarServiceAppointment"
        ],
        "summary": "⚡ Bulk create CarServiceAppointment records",
        "operationId": "bulk_create_CarServiceAppointment",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/CarServiceAppointment"
                }
              },
              "example": [
                {
                  "customer_name": "Example customer_name",
                  "customer_email": "Example customer_email",
                  "customer_phone": "Example customer_phone",
                  "car_make": "Example car_make",
                  "car_model": "Example car_model",
                  "car_year": "Example car_year",
                  "service_type": "oil_change",
                  "appointment_date": "Example appointment_date",
                  "appointment_time": "Example appointment_time"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/CarServiceAppointment"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🚗 Entities — CarServiceAppointment"
        ],
        "summary": "🔄 Bulk update CarServiceAppointment records",
        "operationId": "bulk_update_CarServiceAppointment",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/CarServiceAppointment"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "customer_name": "Example customer_name",
                  "customer_email": "Example customer_email",
                  "customer_phone": "Example customer_phone",
                  "car_make": "Example car_make",
                  "car_model": "Example car_model",
                  "car_year": "Example car_year",
                  "service_type": "oil_change",
                  "appointment_date": "Example appointment_date",
                  "appointment_time": "Example appointment_time"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/CarServiceAppointment"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/CarServiceAppointment/update-many": {
      "patch": {
        "tags": [
          "🚗 Entities — CarServiceAppointment"
        ],
        "summary": "🧩 Update many CarServiceAppointment records by query",
        "operationId": "update_many_CarServiceAppointment",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "customer_name": "Example customer_name"
                },
                "data": {
                  "$set": {
                    "customer_name": "Example customer_name"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/CarServiceAppointment/{CarServiceAppointment_id}": {
      "get": {
        "tags": [
          "🚗 Entities — CarServiceAppointment"
        ],
        "summary": "🔍 Get a CarServiceAppointment record by ID",
        "operationId": "get_CarServiceAppointment",
        "parameters": [
          {
            "name": "CarServiceAppointment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CarServiceAppointment"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🚗 Entities — CarServiceAppointment"
        ],
        "summary": "✏️ Update a CarServiceAppointment record",
        "operationId": "update_CarServiceAppointment",
        "parameters": [
          {
            "name": "CarServiceAppointment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CarServiceAppointment"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CarServiceAppointment"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🚗 Entities — CarServiceAppointment"
        ],
        "summary": "🗑️ Delete a CarServiceAppointment record",
        "operationId": "delete_CarServiceAppointment",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "CarServiceAppointment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/CarServiceAppointment/{CarServiceAppointment_id}/restore": {
      "put": {
        "tags": [
          "🚗 Entities — CarServiceAppointment"
        ],
        "summary": "♻️ Restore a deleted CarServiceAppointment record",
        "operationId": "restore_CarServiceAppointment",
        "parameters": [
          {
            "name": "CarServiceAppointment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CarServiceAppointment"
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicStream": {
      "get": {
        "tags": [
          "📈 Entities — MusicStream"
        ],
        "summary": "📋 List MusicStream records",
        "operationId": "list_MusicStream",
        "description": "Retrieve a list of MusicStream records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MusicStream"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📈 Entities — MusicStream"
        ],
        "summary": "✨ Create a MusicStream record",
        "operationId": "create_MusicStream",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MusicStream"
              },
              "example": {
                "track_id": "Example track_id",
                "listener_email": "Example listener_email",
                "artist_email": "Example artist_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MusicStream"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📈 Entities — MusicStream"
        ],
        "summary": "⚠️ Delete multiple MusicStream records",
        "operationId": "delete_many_MusicStream",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "track_id": "Example track_id"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicStream/bulk": {
      "post": {
        "tags": [
          "📈 Entities — MusicStream"
        ],
        "summary": "⚡ Bulk create MusicStream records",
        "operationId": "bulk_create_MusicStream",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MusicStream"
                }
              },
              "example": [
                {
                  "track_id": "Example track_id",
                  "listener_email": "Example listener_email",
                  "artist_email": "Example artist_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MusicStream"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📈 Entities — MusicStream"
        ],
        "summary": "🔄 Bulk update MusicStream records",
        "operationId": "bulk_update_MusicStream",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MusicStream"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "track_id": "Example track_id",
                  "listener_email": "Example listener_email",
                  "artist_email": "Example artist_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MusicStream"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicStream/update-many": {
      "patch": {
        "tags": [
          "📈 Entities — MusicStream"
        ],
        "summary": "🧩 Update many MusicStream records by query",
        "operationId": "update_many_MusicStream",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "track_id": "Example track_id"
                },
                "data": {
                  "$set": {
                    "track_id": "Example track_id"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicStream/{MusicStream_id}": {
      "get": {
        "tags": [
          "📈 Entities — MusicStream"
        ],
        "summary": "🔍 Get a MusicStream record by ID",
        "operationId": "get_MusicStream",
        "parameters": [
          {
            "name": "MusicStream_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MusicStream"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📈 Entities — MusicStream"
        ],
        "summary": "✏️ Update a MusicStream record",
        "operationId": "update_MusicStream",
        "parameters": [
          {
            "name": "MusicStream_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MusicStream"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MusicStream"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📈 Entities — MusicStream"
        ],
        "summary": "🗑️ Delete a MusicStream record",
        "operationId": "delete_MusicStream",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "MusicStream_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicStream/{MusicStream_id}/restore": {
      "put": {
        "tags": [
          "📈 Entities — MusicStream"
        ],
        "summary": "♻️ Restore a deleted MusicStream record",
        "operationId": "restore_MusicStream",
        "parameters": [
          {
            "name": "MusicStream_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MusicStream"
                }
              }
            }
          }
        }
      }
    },
    "/entities/VerificationSettings": {
      "get": {
        "tags": [
          "🛡️ Entities — VerificationSettings"
        ],
        "summary": "📋 List VerificationSettings records",
        "operationId": "list_VerificationSettings",
        "description": "Retrieve a list of VerificationSettings records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VerificationSettings"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🛡️ Entities — VerificationSettings"
        ],
        "summary": "✨ Create a VerificationSettings record",
        "operationId": "create_VerificationSettings",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VerificationSettings"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VerificationSettings"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🛡️ Entities — VerificationSettings"
        ],
        "summary": "⚠️ Delete multiple VerificationSettings records",
        "operationId": "delete_many_VerificationSettings",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VerificationSettings/bulk": {
      "post": {
        "tags": [
          "🛡️ Entities — VerificationSettings"
        ],
        "summary": "⚡ Bulk create VerificationSettings records",
        "operationId": "bulk_create_VerificationSettings",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/VerificationSettings"
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VerificationSettings"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🛡️ Entities — VerificationSettings"
        ],
        "summary": "🔄 Bulk update VerificationSettings records",
        "operationId": "bulk_update_VerificationSettings",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/VerificationSettings"
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VerificationSettings"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VerificationSettings/update-many": {
      "patch": {
        "tags": [
          "🛡️ Entities — VerificationSettings"
        ],
        "summary": "🧩 Update many VerificationSettings records by query",
        "operationId": "update_many_VerificationSettings",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VerificationSettings/{VerificationSettings_id}": {
      "get": {
        "tags": [
          "🛡️ Entities — VerificationSettings"
        ],
        "summary": "🔍 Get a VerificationSettings record by ID",
        "operationId": "get_VerificationSettings",
        "parameters": [
          {
            "name": "VerificationSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VerificationSettings"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🛡️ Entities — VerificationSettings"
        ],
        "summary": "✏️ Update a VerificationSettings record",
        "operationId": "update_VerificationSettings",
        "parameters": [
          {
            "name": "VerificationSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VerificationSettings"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VerificationSettings"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🛡️ Entities — VerificationSettings"
        ],
        "summary": "🗑️ Delete a VerificationSettings record",
        "operationId": "delete_VerificationSettings",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "VerificationSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VerificationSettings/{VerificationSettings_id}/restore": {
      "put": {
        "tags": [
          "🛡️ Entities — VerificationSettings"
        ],
        "summary": "♻️ Restore a deleted VerificationSettings record",
        "operationId": "restore_VerificationSettings",
        "parameters": [
          {
            "name": "VerificationSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VerificationSettings"
                }
              }
            }
          }
        }
      }
    },
    "/entities/Playlist": {
      "get": {
        "tags": [
          "📻 Entities — Playlist"
        ],
        "summary": "📋 List Playlist records",
        "operationId": "list_Playlist",
        "description": "Retrieve a list of Playlist records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Playlist"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📻 Entities — Playlist"
        ],
        "summary": "✨ Create a Playlist record",
        "operationId": "create_Playlist",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Playlist"
              },
              "example": {
                "title": "Example title",
                "curator_email": "Example curator_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Playlist"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📻 Entities — Playlist"
        ],
        "summary": "⚠️ Delete multiple Playlist records",
        "operationId": "delete_many_Playlist",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "title": "Example title"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Playlist/bulk": {
      "post": {
        "tags": [
          "📻 Entities — Playlist"
        ],
        "summary": "⚡ Bulk create Playlist records",
        "operationId": "bulk_create_Playlist",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Playlist"
                }
              },
              "example": [
                {
                  "title": "Example title",
                  "curator_email": "Example curator_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Playlist"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📻 Entities — Playlist"
        ],
        "summary": "🔄 Bulk update Playlist records",
        "operationId": "bulk_update_Playlist",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Playlist"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "title": "Example title",
                  "curator_email": "Example curator_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Playlist"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Playlist/update-many": {
      "patch": {
        "tags": [
          "📻 Entities — Playlist"
        ],
        "summary": "🧩 Update many Playlist records by query",
        "operationId": "update_many_Playlist",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "title": "Example title"
                },
                "data": {
                  "$set": {
                    "title": "Example title"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Playlist/{Playlist_id}": {
      "get": {
        "tags": [
          "📻 Entities — Playlist"
        ],
        "summary": "🔍 Get a Playlist record by ID",
        "operationId": "get_Playlist",
        "parameters": [
          {
            "name": "Playlist_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Playlist"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📻 Entities — Playlist"
        ],
        "summary": "✏️ Update a Playlist record",
        "operationId": "update_Playlist",
        "parameters": [
          {
            "name": "Playlist_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Playlist"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Playlist"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📻 Entities — Playlist"
        ],
        "summary": "🗑️ Delete a Playlist record",
        "operationId": "delete_Playlist",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "Playlist_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Playlist/{Playlist_id}/restore": {
      "put": {
        "tags": [
          "📻 Entities — Playlist"
        ],
        "summary": "♻️ Restore a deleted Playlist record",
        "operationId": "restore_Playlist",
        "parameters": [
          {
            "name": "Playlist_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Playlist"
                }
              }
            }
          }
        }
      }
    },
    "/entities/ListenerPayment": {
      "get": {
        "tags": [
          "💵 Entities — ListenerPayment"
        ],
        "summary": "📋 List ListenerPayment records",
        "operationId": "list_ListenerPayment",
        "description": "Retrieve a list of ListenerPayment records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ListenerPayment"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "💵 Entities — ListenerPayment"
        ],
        "summary": "✨ Create a ListenerPayment record",
        "operationId": "create_ListenerPayment",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ListenerPayment"
              },
              "example": {
                "listener_email": "Example listener_email",
                "amount": 0,
                "type": "per_stream"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ListenerPayment"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💵 Entities — ListenerPayment"
        ],
        "summary": "⚠️ Delete multiple ListenerPayment records",
        "operationId": "delete_many_ListenerPayment",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "listener_email": "Example listener_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/ListenerPayment/bulk": {
      "post": {
        "tags": [
          "💵 Entities — ListenerPayment"
        ],
        "summary": "⚡ Bulk create ListenerPayment records",
        "operationId": "bulk_create_ListenerPayment",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/ListenerPayment"
                }
              },
              "example": [
                {
                  "listener_email": "Example listener_email",
                  "amount": 0,
                  "type": "per_stream"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ListenerPayment"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💵 Entities — ListenerPayment"
        ],
        "summary": "🔄 Bulk update ListenerPayment records",
        "operationId": "bulk_update_ListenerPayment",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/ListenerPayment"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "listener_email": "Example listener_email",
                  "amount": 0,
                  "type": "per_stream"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ListenerPayment"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/ListenerPayment/update-many": {
      "patch": {
        "tags": [
          "💵 Entities — ListenerPayment"
        ],
        "summary": "🧩 Update many ListenerPayment records by query",
        "operationId": "update_many_ListenerPayment",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "listener_email": "Example listener_email"
                },
                "data": {
                  "$set": {
                    "listener_email": "Example listener_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/ListenerPayment/{ListenerPayment_id}": {
      "get": {
        "tags": [
          "💵 Entities — ListenerPayment"
        ],
        "summary": "🔍 Get a ListenerPayment record by ID",
        "operationId": "get_ListenerPayment",
        "parameters": [
          {
            "name": "ListenerPayment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ListenerPayment"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💵 Entities — ListenerPayment"
        ],
        "summary": "✏️ Update a ListenerPayment record",
        "operationId": "update_ListenerPayment",
        "parameters": [
          {
            "name": "ListenerPayment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ListenerPayment"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ListenerPayment"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💵 Entities — ListenerPayment"
        ],
        "summary": "🗑️ Delete a ListenerPayment record",
        "operationId": "delete_ListenerPayment",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "ListenerPayment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/ListenerPayment/{ListenerPayment_id}/restore": {
      "put": {
        "tags": [
          "💵 Entities — ListenerPayment"
        ],
        "summary": "♻️ Restore a deleted ListenerPayment record",
        "operationId": "restore_ListenerPayment",
        "parameters": [
          {
            "name": "ListenerPayment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ListenerPayment"
                }
              }
            }
          }
        }
      }
    },
    "/entities/NameChangeRequest": {
      "get": {
        "tags": [
          "✏️ Entities — NameChangeRequest"
        ],
        "summary": "📋 List NameChangeRequest records",
        "operationId": "list_NameChangeRequest",
        "description": "Retrieve a list of NameChangeRequest records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/NameChangeRequest"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "✏️ Entities — NameChangeRequest"
        ],
        "summary": "✨ Create a NameChangeRequest record",
        "operationId": "create_NameChangeRequest",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/NameChangeRequest"
              },
              "example": {
                "user_email": "Example user_email",
                "current_name": "Example current_name",
                "requested_name": "Example requested_name",
                "name_type": "profile"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/NameChangeRequest"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "✏️ Entities — NameChangeRequest"
        ],
        "summary": "⚠️ Delete multiple NameChangeRequest records",
        "operationId": "delete_many_NameChangeRequest",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "user_email": "Example user_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/NameChangeRequest/bulk": {
      "post": {
        "tags": [
          "✏️ Entities — NameChangeRequest"
        ],
        "summary": "⚡ Bulk create NameChangeRequest records",
        "operationId": "bulk_create_NameChangeRequest",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/NameChangeRequest"
                }
              },
              "example": [
                {
                  "user_email": "Example user_email",
                  "current_name": "Example current_name",
                  "requested_name": "Example requested_name",
                  "name_type": "profile"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/NameChangeRequest"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "✏️ Entities — NameChangeRequest"
        ],
        "summary": "🔄 Bulk update NameChangeRequest records",
        "operationId": "bulk_update_NameChangeRequest",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/NameChangeRequest"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "user_email": "Example user_email",
                  "current_name": "Example current_name",
                  "requested_name": "Example requested_name",
                  "name_type": "profile"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/NameChangeRequest"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/NameChangeRequest/update-many": {
      "patch": {
        "tags": [
          "✏️ Entities — NameChangeRequest"
        ],
        "summary": "🧩 Update many NameChangeRequest records by query",
        "operationId": "update_many_NameChangeRequest",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "user_email": "Example user_email"
                },
                "data": {
                  "$set": {
                    "user_email": "Example user_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/NameChangeRequest/{NameChangeRequest_id}": {
      "get": {
        "tags": [
          "✏️ Entities — NameChangeRequest"
        ],
        "summary": "🔍 Get a NameChangeRequest record by ID",
        "operationId": "get_NameChangeRequest",
        "parameters": [
          {
            "name": "NameChangeRequest_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/NameChangeRequest"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "✏️ Entities — NameChangeRequest"
        ],
        "summary": "✏️ Update a NameChangeRequest record",
        "operationId": "update_NameChangeRequest",
        "parameters": [
          {
            "name": "NameChangeRequest_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/NameChangeRequest"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/NameChangeRequest"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "✏️ Entities — NameChangeRequest"
        ],
        "summary": "🗑️ Delete a NameChangeRequest record",
        "operationId": "delete_NameChangeRequest",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "NameChangeRequest_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/NameChangeRequest/{NameChangeRequest_id}/restore": {
      "put": {
        "tags": [
          "✏️ Entities — NameChangeRequest"
        ],
        "summary": "♻️ Restore a deleted NameChangeRequest record",
        "operationId": "restore_NameChangeRequest",
        "parameters": [
          {
            "name": "NameChangeRequest_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/NameChangeRequest"
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultFile": {
      "get": {
        "tags": [
          "🗂️ Entities — VaultFile"
        ],
        "summary": "📋 List VaultFile records",
        "operationId": "list_VaultFile",
        "description": "Retrieve a list of VaultFile records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VaultFile"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🗂️ Entities — VaultFile"
        ],
        "summary": "✨ Create a VaultFile record",
        "operationId": "create_VaultFile",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VaultFile"
              },
              "example": {
                "file_name": "Example file_name",
                "file_type": "image",
                "file_uri": "Example file_uri",
                "file_size": 0
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VaultFile"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🗂️ Entities — VaultFile"
        ],
        "summary": "⚠️ Delete multiple VaultFile records",
        "operationId": "delete_many_VaultFile",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "file_name": "Example file_name"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultFile/bulk": {
      "post": {
        "tags": [
          "🗂️ Entities — VaultFile"
        ],
        "summary": "⚡ Bulk create VaultFile records",
        "operationId": "bulk_create_VaultFile",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/VaultFile"
                }
              },
              "example": [
                {
                  "file_name": "Example file_name",
                  "file_type": "image",
                  "file_uri": "Example file_uri",
                  "file_size": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VaultFile"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🗂️ Entities — VaultFile"
        ],
        "summary": "🔄 Bulk update VaultFile records",
        "operationId": "bulk_update_VaultFile",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/VaultFile"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "file_name": "Example file_name",
                  "file_type": "image",
                  "file_uri": "Example file_uri",
                  "file_size": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VaultFile"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultFile/update-many": {
      "patch": {
        "tags": [
          "🗂️ Entities — VaultFile"
        ],
        "summary": "🧩 Update many VaultFile records by query",
        "operationId": "update_many_VaultFile",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "file_name": "Example file_name"
                },
                "data": {
                  "$set": {
                    "file_name": "Example file_name"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultFile/{VaultFile_id}": {
      "get": {
        "tags": [
          "🗂️ Entities — VaultFile"
        ],
        "summary": "🔍 Get a VaultFile record by ID",
        "operationId": "get_VaultFile",
        "parameters": [
          {
            "name": "VaultFile_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VaultFile"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🗂️ Entities — VaultFile"
        ],
        "summary": "✏️ Update a VaultFile record",
        "operationId": "update_VaultFile",
        "parameters": [
          {
            "name": "VaultFile_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VaultFile"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VaultFile"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🗂️ Entities — VaultFile"
        ],
        "summary": "🗑️ Delete a VaultFile record",
        "operationId": "delete_VaultFile",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "VaultFile_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultFile/{VaultFile_id}/restore": {
      "put": {
        "tags": [
          "🗂️ Entities — VaultFile"
        ],
        "summary": "♻️ Restore a deleted VaultFile record",
        "operationId": "restore_VaultFile",
        "parameters": [
          {
            "name": "VaultFile_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VaultFile"
                }
              }
            }
          }
        }
      }
    },
    "/entities/GroupMessage": {
      "get": {
        "tags": [
          "🗨️ Entities — GroupMessage"
        ],
        "summary": "📋 List GroupMessage records",
        "operationId": "list_GroupMessage",
        "description": "Retrieve a list of GroupMessage records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/GroupMessage"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🗨️ Entities — GroupMessage"
        ],
        "summary": "✨ Create a GroupMessage record",
        "operationId": "create_GroupMessage",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GroupMessage"
              },
              "example": {
                "group_id": "Example group_id",
                "sender_email": "Example sender_email",
                "content": "Example content"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GroupMessage"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🗨️ Entities — GroupMessage"
        ],
        "summary": "⚠️ Delete multiple GroupMessage records",
        "operationId": "delete_many_GroupMessage",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "group_id": "Example group_id"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/GroupMessage/bulk": {
      "post": {
        "tags": [
          "🗨️ Entities — GroupMessage"
        ],
        "summary": "⚡ Bulk create GroupMessage records",
        "operationId": "bulk_create_GroupMessage",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/GroupMessage"
                }
              },
              "example": [
                {
                  "group_id": "Example group_id",
                  "sender_email": "Example sender_email",
                  "content": "Example content"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/GroupMessage"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🗨️ Entities — GroupMessage"
        ],
        "summary": "🔄 Bulk update GroupMessage records",
        "operationId": "bulk_update_GroupMessage",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/GroupMessage"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "group_id": "Example group_id",
                  "sender_email": "Example sender_email",
                  "content": "Example content"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/GroupMessage"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/GroupMessage/update-many": {
      "patch": {
        "tags": [
          "🗨️ Entities — GroupMessage"
        ],
        "summary": "🧩 Update many GroupMessage records by query",
        "operationId": "update_many_GroupMessage",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "group_id": "Example group_id"
                },
                "data": {
                  "$set": {
                    "group_id": "Example group_id"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/GroupMessage/{GroupMessage_id}": {
      "get": {
        "tags": [
          "🗨️ Entities — GroupMessage"
        ],
        "summary": "🔍 Get a GroupMessage record by ID",
        "operationId": "get_GroupMessage",
        "parameters": [
          {
            "name": "GroupMessage_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GroupMessage"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🗨️ Entities — GroupMessage"
        ],
        "summary": "✏️ Update a GroupMessage record",
        "operationId": "update_GroupMessage",
        "parameters": [
          {
            "name": "GroupMessage_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GroupMessage"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GroupMessage"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🗨️ Entities — GroupMessage"
        ],
        "summary": "🗑️ Delete a GroupMessage record",
        "operationId": "delete_GroupMessage",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "GroupMessage_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/GroupMessage/{GroupMessage_id}/restore": {
      "put": {
        "tags": [
          "🗨️ Entities — GroupMessage"
        ],
        "summary": "♻️ Restore a deleted GroupMessage record",
        "operationId": "restore_GroupMessage",
        "parameters": [
          {
            "name": "GroupMessage_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GroupMessage"
                }
              }
            }
          }
        }
      }
    },
    "/entities/CoachingSession": {
      "get": {
        "tags": [
          "🎯 Entities — CoachingSession"
        ],
        "summary": "📋 List CoachingSession records",
        "operationId": "list_CoachingSession",
        "description": "Retrieve a list of CoachingSession records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/CoachingSession"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🎯 Entities — CoachingSession"
        ],
        "summary": "✨ Create a CoachingSession record",
        "operationId": "create_CoachingSession",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CoachingSession"
              },
              "example": {
                "client_email": "Example client_email",
                "scheduled_date": "Example scheduled_date",
                "session_type": "personal_coaching"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CoachingSession"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎯 Entities — CoachingSession"
        ],
        "summary": "⚠️ Delete multiple CoachingSession records",
        "operationId": "delete_many_CoachingSession",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "client_email": "Example client_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/CoachingSession/bulk": {
      "post": {
        "tags": [
          "🎯 Entities — CoachingSession"
        ],
        "summary": "⚡ Bulk create CoachingSession records",
        "operationId": "bulk_create_CoachingSession",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/CoachingSession"
                }
              },
              "example": [
                {
                  "client_email": "Example client_email",
                  "scheduled_date": "Example scheduled_date",
                  "session_type": "personal_coaching"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/CoachingSession"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎯 Entities — CoachingSession"
        ],
        "summary": "🔄 Bulk update CoachingSession records",
        "operationId": "bulk_update_CoachingSession",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/CoachingSession"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "client_email": "Example client_email",
                  "scheduled_date": "Example scheduled_date",
                  "session_type": "personal_coaching"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/CoachingSession"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/CoachingSession/update-many": {
      "patch": {
        "tags": [
          "🎯 Entities — CoachingSession"
        ],
        "summary": "🧩 Update many CoachingSession records by query",
        "operationId": "update_many_CoachingSession",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "client_email": "Example client_email"
                },
                "data": {
                  "$set": {
                    "client_email": "Example client_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/CoachingSession/{CoachingSession_id}": {
      "get": {
        "tags": [
          "🎯 Entities — CoachingSession"
        ],
        "summary": "🔍 Get a CoachingSession record by ID",
        "operationId": "get_CoachingSession",
        "parameters": [
          {
            "name": "CoachingSession_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CoachingSession"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎯 Entities — CoachingSession"
        ],
        "summary": "✏️ Update a CoachingSession record",
        "operationId": "update_CoachingSession",
        "parameters": [
          {
            "name": "CoachingSession_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CoachingSession"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CoachingSession"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎯 Entities — CoachingSession"
        ],
        "summary": "🗑️ Delete a CoachingSession record",
        "operationId": "delete_CoachingSession",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "CoachingSession_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/CoachingSession/{CoachingSession_id}/restore": {
      "put": {
        "tags": [
          "🎯 Entities — CoachingSession"
        ],
        "summary": "♻️ Restore a deleted CoachingSession record",
        "operationId": "restore_CoachingSession",
        "parameters": [
          {
            "name": "CoachingSession_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CoachingSession"
                }
              }
            }
          }
        }
      }
    },
    "/entities/Group": {
      "get": {
        "tags": [
          "👥 Entities — Group"
        ],
        "summary": "📋 List Group records",
        "operationId": "list_Group",
        "description": "Retrieve a list of Group records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Group"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "👥 Entities — Group"
        ],
        "summary": "✨ Create a Group record",
        "operationId": "create_Group",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Group"
              },
              "example": {
                "name": "Example name",
                "admin_email": "Example admin_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Group"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "👥 Entities — Group"
        ],
        "summary": "⚠️ Delete multiple Group records",
        "operationId": "delete_many_Group",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "name": "Example name"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Group/bulk": {
      "post": {
        "tags": [
          "👥 Entities — Group"
        ],
        "summary": "⚡ Bulk create Group records",
        "operationId": "bulk_create_Group",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Group"
                }
              },
              "example": [
                {
                  "name": "Example name",
                  "admin_email": "Example admin_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Group"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "👥 Entities — Group"
        ],
        "summary": "🔄 Bulk update Group records",
        "operationId": "bulk_update_Group",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Group"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "name": "Example name",
                  "admin_email": "Example admin_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Group"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Group/update-many": {
      "patch": {
        "tags": [
          "👥 Entities — Group"
        ],
        "summary": "🧩 Update many Group records by query",
        "operationId": "update_many_Group",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "name": "Example name"
                },
                "data": {
                  "$set": {
                    "name": "Example name"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Group/{Group_id}": {
      "get": {
        "tags": [
          "👥 Entities — Group"
        ],
        "summary": "🔍 Get a Group record by ID",
        "operationId": "get_Group",
        "parameters": [
          {
            "name": "Group_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Group"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "👥 Entities — Group"
        ],
        "summary": "✏️ Update a Group record",
        "operationId": "update_Group",
        "parameters": [
          {
            "name": "Group_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Group"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Group"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "👥 Entities — Group"
        ],
        "summary": "🗑️ Delete a Group record",
        "operationId": "delete_Group",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "Group_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Group/{Group_id}/restore": {
      "put": {
        "tags": [
          "👥 Entities — Group"
        ],
        "summary": "♻️ Restore a deleted Group record",
        "operationId": "restore_Group",
        "parameters": [
          {
            "name": "Group_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Group"
                }
              }
            }
          }
        }
      }
    },
    "/entities/JobPosting": {
      "get": {
        "tags": [
          "💼 Entities — JobPosting"
        ],
        "summary": "📋 List JobPosting records",
        "operationId": "list_JobPosting",
        "description": "Retrieve a list of JobPosting records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/JobPosting"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "💼 Entities — JobPosting"
        ],
        "summary": "✨ Create a JobPosting record",
        "operationId": "create_JobPosting",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/JobPosting"
              },
              "example": {
                "title": "Example title",
                "description": "Example description"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/JobPosting"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💼 Entities — JobPosting"
        ],
        "summary": "⚠️ Delete multiple JobPosting records",
        "operationId": "delete_many_JobPosting",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "title": "Example title"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/JobPosting/bulk": {
      "post": {
        "tags": [
          "💼 Entities — JobPosting"
        ],
        "summary": "⚡ Bulk create JobPosting records",
        "operationId": "bulk_create_JobPosting",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/JobPosting"
                }
              },
              "example": [
                {
                  "title": "Example title",
                  "description": "Example description"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/JobPosting"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💼 Entities — JobPosting"
        ],
        "summary": "🔄 Bulk update JobPosting records",
        "operationId": "bulk_update_JobPosting",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/JobPosting"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "title": "Example title",
                  "description": "Example description"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/JobPosting"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/JobPosting/update-many": {
      "patch": {
        "tags": [
          "💼 Entities — JobPosting"
        ],
        "summary": "🧩 Update many JobPosting records by query",
        "operationId": "update_many_JobPosting",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "title": "Example title"
                },
                "data": {
                  "$set": {
                    "title": "Example title"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/JobPosting/{JobPosting_id}": {
      "get": {
        "tags": [
          "💼 Entities — JobPosting"
        ],
        "summary": "🔍 Get a JobPosting record by ID",
        "operationId": "get_JobPosting",
        "parameters": [
          {
            "name": "JobPosting_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/JobPosting"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💼 Entities — JobPosting"
        ],
        "summary": "✏️ Update a JobPosting record",
        "operationId": "update_JobPosting",
        "parameters": [
          {
            "name": "JobPosting_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/JobPosting"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/JobPosting"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💼 Entities — JobPosting"
        ],
        "summary": "🗑️ Delete a JobPosting record",
        "operationId": "delete_JobPosting",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "JobPosting_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/JobPosting/{JobPosting_id}/restore": {
      "put": {
        "tags": [
          "💼 Entities — JobPosting"
        ],
        "summary": "♻️ Restore a deleted JobPosting record",
        "operationId": "restore_JobPosting",
        "parameters": [
          {
            "name": "JobPosting_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/JobPosting"
                }
              }
            }
          }
        }
      }
    },
    "/entities/FollowRequest": {
      "get": {
        "tags": [
          "🤝 Entities — FollowRequest"
        ],
        "summary": "📋 List FollowRequest records",
        "operationId": "list_FollowRequest",
        "description": "Retrieve a list of FollowRequest records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/FollowRequest"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🤝 Entities — FollowRequest"
        ],
        "summary": "✨ Create a FollowRequest record",
        "operationId": "create_FollowRequest",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/FollowRequest"
              },
              "example": {
                "from_email": "Example from_email",
                "to_email": "Example to_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/FollowRequest"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🤝 Entities — FollowRequest"
        ],
        "summary": "⚠️ Delete multiple FollowRequest records",
        "operationId": "delete_many_FollowRequest",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "from_email": "Example from_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/FollowRequest/bulk": {
      "post": {
        "tags": [
          "🤝 Entities — FollowRequest"
        ],
        "summary": "⚡ Bulk create FollowRequest records",
        "operationId": "bulk_create_FollowRequest",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/FollowRequest"
                }
              },
              "example": [
                {
                  "from_email": "Example from_email",
                  "to_email": "Example to_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/FollowRequest"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🤝 Entities — FollowRequest"
        ],
        "summary": "🔄 Bulk update FollowRequest records",
        "operationId": "bulk_update_FollowRequest",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/FollowRequest"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "from_email": "Example from_email",
                  "to_email": "Example to_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/FollowRequest"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/FollowRequest/update-many": {
      "patch": {
        "tags": [
          "🤝 Entities — FollowRequest"
        ],
        "summary": "🧩 Update many FollowRequest records by query",
        "operationId": "update_many_FollowRequest",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "from_email": "Example from_email"
                },
                "data": {
                  "$set": {
                    "from_email": "Example from_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/FollowRequest/{FollowRequest_id}": {
      "get": {
        "tags": [
          "🤝 Entities — FollowRequest"
        ],
        "summary": "🔍 Get a FollowRequest record by ID",
        "operationId": "get_FollowRequest",
        "parameters": [
          {
            "name": "FollowRequest_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/FollowRequest"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🤝 Entities — FollowRequest"
        ],
        "summary": "✏️ Update a FollowRequest record",
        "operationId": "update_FollowRequest",
        "parameters": [
          {
            "name": "FollowRequest_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/FollowRequest"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/FollowRequest"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🤝 Entities — FollowRequest"
        ],
        "summary": "🗑️ Delete a FollowRequest record",
        "operationId": "delete_FollowRequest",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "FollowRequest_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/FollowRequest/{FollowRequest_id}/restore": {
      "put": {
        "tags": [
          "🤝 Entities — FollowRequest"
        ],
        "summary": "♻️ Restore a deleted FollowRequest record",
        "operationId": "restore_FollowRequest",
        "parameters": [
          {
            "name": "FollowRequest_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/FollowRequest"
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveSignal": {
      "get": {
        "tags": [
          "📶 Entities — LiveSignal"
        ],
        "summary": "📋 List LiveSignal records",
        "operationId": "list_LiveSignal",
        "description": "Retrieve a list of LiveSignal records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/LiveSignal"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📶 Entities — LiveSignal"
        ],
        "summary": "✨ Create a LiveSignal record",
        "operationId": "create_LiveSignal",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LiveSignal"
              },
              "example": {
                "pair_code": "Example pair_code",
                "owner_email": "Example owner_email",
                "from_role": "studio",
                "kind": "offer"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LiveSignal"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📶 Entities — LiveSignal"
        ],
        "summary": "⚠️ Delete multiple LiveSignal records",
        "operationId": "delete_many_LiveSignal",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "pair_code": "Example pair_code"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveSignal/bulk": {
      "post": {
        "tags": [
          "📶 Entities — LiveSignal"
        ],
        "summary": "⚡ Bulk create LiveSignal records",
        "operationId": "bulk_create_LiveSignal",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/LiveSignal"
                }
              },
              "example": [
                {
                  "pair_code": "Example pair_code",
                  "owner_email": "Example owner_email",
                  "from_role": "studio",
                  "kind": "offer"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/LiveSignal"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📶 Entities — LiveSignal"
        ],
        "summary": "🔄 Bulk update LiveSignal records",
        "operationId": "bulk_update_LiveSignal",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/LiveSignal"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "pair_code": "Example pair_code",
                  "owner_email": "Example owner_email",
                  "from_role": "studio",
                  "kind": "offer"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/LiveSignal"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveSignal/update-many": {
      "patch": {
        "tags": [
          "📶 Entities — LiveSignal"
        ],
        "summary": "🧩 Update many LiveSignal records by query",
        "operationId": "update_many_LiveSignal",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "pair_code": "Example pair_code"
                },
                "data": {
                  "$set": {
                    "pair_code": "Example pair_code"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveSignal/{LiveSignal_id}": {
      "get": {
        "tags": [
          "📶 Entities — LiveSignal"
        ],
        "summary": "🔍 Get a LiveSignal record by ID",
        "operationId": "get_LiveSignal",
        "parameters": [
          {
            "name": "LiveSignal_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LiveSignal"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📶 Entities — LiveSignal"
        ],
        "summary": "✏️ Update a LiveSignal record",
        "operationId": "update_LiveSignal",
        "parameters": [
          {
            "name": "LiveSignal_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LiveSignal"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LiveSignal"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📶 Entities — LiveSignal"
        ],
        "summary": "🗑️ Delete a LiveSignal record",
        "operationId": "delete_LiveSignal",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "LiveSignal_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveSignal/{LiveSignal_id}/restore": {
      "put": {
        "tags": [
          "📶 Entities — LiveSignal"
        ],
        "summary": "♻️ Restore a deleted LiveSignal record",
        "operationId": "restore_LiveSignal",
        "parameters": [
          {
            "name": "LiveSignal_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LiveSignal"
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveSession": {
      "get": {
        "tags": [
          "🔴 Entities — LiveSession"
        ],
        "summary": "📋 List LiveSession records",
        "operationId": "list_LiveSession",
        "description": "Retrieve a list of LiveSession records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/LiveSession"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🔴 Entities — LiveSession"
        ],
        "summary": "✨ Create a LiveSession record",
        "operationId": "create_LiveSession",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LiveSession"
              },
              "example": {
                "title": "Example title",
                "host_email": "Example host_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LiveSession"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🔴 Entities — LiveSession"
        ],
        "summary": "⚠️ Delete multiple LiveSession records",
        "operationId": "delete_many_LiveSession",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "title": "Example title"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveSession/bulk": {
      "post": {
        "tags": [
          "🔴 Entities — LiveSession"
        ],
        "summary": "⚡ Bulk create LiveSession records",
        "operationId": "bulk_create_LiveSession",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/LiveSession"
                }
              },
              "example": [
                {
                  "title": "Example title",
                  "host_email": "Example host_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/LiveSession"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🔴 Entities — LiveSession"
        ],
        "summary": "🔄 Bulk update LiveSession records",
        "operationId": "bulk_update_LiveSession",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/LiveSession"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "title": "Example title",
                  "host_email": "Example host_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/LiveSession"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveSession/update-many": {
      "patch": {
        "tags": [
          "🔴 Entities — LiveSession"
        ],
        "summary": "🧩 Update many LiveSession records by query",
        "operationId": "update_many_LiveSession",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "title": "Example title"
                },
                "data": {
                  "$set": {
                    "title": "Example title"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveSession/{LiveSession_id}": {
      "get": {
        "tags": [
          "🔴 Entities — LiveSession"
        ],
        "summary": "🔍 Get a LiveSession record by ID",
        "operationId": "get_LiveSession",
        "parameters": [
          {
            "name": "LiveSession_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LiveSession"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🔴 Entities — LiveSession"
        ],
        "summary": "✏️ Update a LiveSession record",
        "operationId": "update_LiveSession",
        "parameters": [
          {
            "name": "LiveSession_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LiveSession"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LiveSession"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🔴 Entities — LiveSession"
        ],
        "summary": "🗑️ Delete a LiveSession record",
        "operationId": "delete_LiveSession",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "LiveSession_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveSession/{LiveSession_id}/restore": {
      "put": {
        "tags": [
          "🔴 Entities — LiveSession"
        ],
        "summary": "♻️ Restore a deleted LiveSession record",
        "operationId": "restore_LiveSession",
        "parameters": [
          {
            "name": "LiveSession_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LiveSession"
                }
              }
            }
          }
        }
      }
    },
    "/entities/GroupPost": {
      "get": {
        "tags": [
          "📌 Entities — GroupPost"
        ],
        "summary": "📋 List GroupPost records",
        "operationId": "list_GroupPost",
        "description": "Retrieve a list of GroupPost records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/GroupPost"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📌 Entities — GroupPost"
        ],
        "summary": "✨ Create a GroupPost record",
        "operationId": "create_GroupPost",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GroupPost"
              },
              "example": {
                "group_id": "Example group_id",
                "content": "Example content",
                "author_email": "Example author_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GroupPost"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📌 Entities — GroupPost"
        ],
        "summary": "⚠️ Delete multiple GroupPost records",
        "operationId": "delete_many_GroupPost",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "group_id": "Example group_id"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/GroupPost/bulk": {
      "post": {
        "tags": [
          "📌 Entities — GroupPost"
        ],
        "summary": "⚡ Bulk create GroupPost records",
        "operationId": "bulk_create_GroupPost",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/GroupPost"
                }
              },
              "example": [
                {
                  "group_id": "Example group_id",
                  "content": "Example content",
                  "author_email": "Example author_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/GroupPost"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📌 Entities — GroupPost"
        ],
        "summary": "🔄 Bulk update GroupPost records",
        "operationId": "bulk_update_GroupPost",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/GroupPost"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "group_id": "Example group_id",
                  "content": "Example content",
                  "author_email": "Example author_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/GroupPost"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/GroupPost/update-many": {
      "patch": {
        "tags": [
          "📌 Entities — GroupPost"
        ],
        "summary": "🧩 Update many GroupPost records by query",
        "operationId": "update_many_GroupPost",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "group_id": "Example group_id"
                },
                "data": {
                  "$set": {
                    "group_id": "Example group_id"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/GroupPost/{GroupPost_id}": {
      "get": {
        "tags": [
          "📌 Entities — GroupPost"
        ],
        "summary": "🔍 Get a GroupPost record by ID",
        "operationId": "get_GroupPost",
        "parameters": [
          {
            "name": "GroupPost_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GroupPost"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📌 Entities — GroupPost"
        ],
        "summary": "✏️ Update a GroupPost record",
        "operationId": "update_GroupPost",
        "parameters": [
          {
            "name": "GroupPost_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GroupPost"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GroupPost"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📌 Entities — GroupPost"
        ],
        "summary": "🗑️ Delete a GroupPost record",
        "operationId": "delete_GroupPost",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "GroupPost_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/GroupPost/{GroupPost_id}/restore": {
      "put": {
        "tags": [
          "📌 Entities — GroupPost"
        ],
        "summary": "♻️ Restore a deleted GroupPost record",
        "operationId": "restore_GroupPost",
        "parameters": [
          {
            "name": "GroupPost_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GroupPost"
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicSettings": {
      "get": {
        "tags": [
          "🎚️ Entities — MusicSettings"
        ],
        "summary": "📋 List MusicSettings records",
        "operationId": "list_MusicSettings",
        "description": "Retrieve a list of MusicSettings records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MusicSettings"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🎚️ Entities — MusicSettings"
        ],
        "summary": "✨ Create a MusicSettings record",
        "operationId": "create_MusicSettings",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MusicSettings"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MusicSettings"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎚️ Entities — MusicSettings"
        ],
        "summary": "⚠️ Delete multiple MusicSettings records",
        "operationId": "delete_many_MusicSettings",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicSettings/bulk": {
      "post": {
        "tags": [
          "🎚️ Entities — MusicSettings"
        ],
        "summary": "⚡ Bulk create MusicSettings records",
        "operationId": "bulk_create_MusicSettings",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MusicSettings"
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MusicSettings"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎚️ Entities — MusicSettings"
        ],
        "summary": "🔄 Bulk update MusicSettings records",
        "operationId": "bulk_update_MusicSettings",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MusicSettings"
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MusicSettings"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicSettings/update-many": {
      "patch": {
        "tags": [
          "🎚️ Entities — MusicSettings"
        ],
        "summary": "🧩 Update many MusicSettings records by query",
        "operationId": "update_many_MusicSettings",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicSettings/{MusicSettings_id}": {
      "get": {
        "tags": [
          "🎚️ Entities — MusicSettings"
        ],
        "summary": "🔍 Get a MusicSettings record by ID",
        "operationId": "get_MusicSettings",
        "parameters": [
          {
            "name": "MusicSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MusicSettings"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎚️ Entities — MusicSettings"
        ],
        "summary": "✏️ Update a MusicSettings record",
        "operationId": "update_MusicSettings",
        "parameters": [
          {
            "name": "MusicSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MusicSettings"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MusicSettings"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎚️ Entities — MusicSettings"
        ],
        "summary": "🗑️ Delete a MusicSettings record",
        "operationId": "delete_MusicSettings",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "MusicSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MusicSettings/{MusicSettings_id}/restore": {
      "put": {
        "tags": [
          "🎚️ Entities — MusicSettings"
        ],
        "summary": "♻️ Restore a deleted MusicSettings record",
        "operationId": "restore_MusicSettings",
        "parameters": [
          {
            "name": "MusicSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MusicSettings"
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultSettings": {
      "get": {
        "tags": [
          "🔐 Entities — VaultSettings"
        ],
        "summary": "📋 List VaultSettings records",
        "operationId": "list_VaultSettings",
        "description": "Retrieve a list of VaultSettings records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VaultSettings"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🔐 Entities — VaultSettings"
        ],
        "summary": "✨ Create a VaultSettings record",
        "operationId": "create_VaultSettings",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VaultSettings"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VaultSettings"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🔐 Entities — VaultSettings"
        ],
        "summary": "⚠️ Delete multiple VaultSettings records",
        "operationId": "delete_many_VaultSettings",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultSettings/bulk": {
      "post": {
        "tags": [
          "🔐 Entities — VaultSettings"
        ],
        "summary": "⚡ Bulk create VaultSettings records",
        "operationId": "bulk_create_VaultSettings",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/VaultSettings"
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VaultSettings"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🔐 Entities — VaultSettings"
        ],
        "summary": "🔄 Bulk update VaultSettings records",
        "operationId": "bulk_update_VaultSettings",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/VaultSettings"
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/VaultSettings"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultSettings/update-many": {
      "patch": {
        "tags": [
          "🔐 Entities — VaultSettings"
        ],
        "summary": "🧩 Update many VaultSettings records by query",
        "operationId": "update_many_VaultSettings",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultSettings/{VaultSettings_id}": {
      "get": {
        "tags": [
          "🔐 Entities — VaultSettings"
        ],
        "summary": "🔍 Get a VaultSettings record by ID",
        "operationId": "get_VaultSettings",
        "parameters": [
          {
            "name": "VaultSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VaultSettings"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🔐 Entities — VaultSettings"
        ],
        "summary": "✏️ Update a VaultSettings record",
        "operationId": "update_VaultSettings",
        "parameters": [
          {
            "name": "VaultSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VaultSettings"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VaultSettings"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🔐 Entities — VaultSettings"
        ],
        "summary": "🗑️ Delete a VaultSettings record",
        "operationId": "delete_VaultSettings",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "VaultSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/VaultSettings/{VaultSettings_id}/restore": {
      "put": {
        "tags": [
          "🔐 Entities — VaultSettings"
        ],
        "summary": "♻️ Restore a deleted VaultSettings record",
        "operationId": "restore_VaultSettings",
        "parameters": [
          {
            "name": "VaultSettings_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VaultSettings"
                }
              }
            }
          }
        }
      }
    },
    "/entities/MasteringOrder": {
      "get": {
        "tags": [
          "🎛️ Entities — MasteringOrder"
        ],
        "summary": "📋 List MasteringOrder records",
        "operationId": "list_MasteringOrder",
        "description": "Retrieve a list of MasteringOrder records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MasteringOrder"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🎛️ Entities — MasteringOrder"
        ],
        "summary": "✨ Create a MasteringOrder record",
        "operationId": "create_MasteringOrder",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MasteringOrder"
              },
              "example": {
                "customer_email": "Example customer_email",
                "tier": "ai",
                "file_name": "Example file_name",
                "file_uri": "Example file_uri"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MasteringOrder"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎛️ Entities — MasteringOrder"
        ],
        "summary": "⚠️ Delete multiple MasteringOrder records",
        "operationId": "delete_many_MasteringOrder",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "customer_email": "Example customer_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MasteringOrder/bulk": {
      "post": {
        "tags": [
          "🎛️ Entities — MasteringOrder"
        ],
        "summary": "⚡ Bulk create MasteringOrder records",
        "operationId": "bulk_create_MasteringOrder",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MasteringOrder"
                }
              },
              "example": [
                {
                  "customer_email": "Example customer_email",
                  "tier": "ai",
                  "file_name": "Example file_name",
                  "file_uri": "Example file_uri"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MasteringOrder"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎛️ Entities — MasteringOrder"
        ],
        "summary": "🔄 Bulk update MasteringOrder records",
        "operationId": "bulk_update_MasteringOrder",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/MasteringOrder"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "customer_email": "Example customer_email",
                  "tier": "ai",
                  "file_name": "Example file_name",
                  "file_uri": "Example file_uri"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MasteringOrder"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MasteringOrder/update-many": {
      "patch": {
        "tags": [
          "🎛️ Entities — MasteringOrder"
        ],
        "summary": "🧩 Update many MasteringOrder records by query",
        "operationId": "update_many_MasteringOrder",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "customer_email": "Example customer_email"
                },
                "data": {
                  "$set": {
                    "customer_email": "Example customer_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MasteringOrder/{MasteringOrder_id}": {
      "get": {
        "tags": [
          "🎛️ Entities — MasteringOrder"
        ],
        "summary": "🔍 Get a MasteringOrder record by ID",
        "operationId": "get_MasteringOrder",
        "parameters": [
          {
            "name": "MasteringOrder_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MasteringOrder"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎛️ Entities — MasteringOrder"
        ],
        "summary": "✏️ Update a MasteringOrder record",
        "operationId": "update_MasteringOrder",
        "parameters": [
          {
            "name": "MasteringOrder_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MasteringOrder"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MasteringOrder"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎛️ Entities — MasteringOrder"
        ],
        "summary": "🗑️ Delete a MasteringOrder record",
        "operationId": "delete_MasteringOrder",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "MasteringOrder_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/MasteringOrder/{MasteringOrder_id}/restore": {
      "put": {
        "tags": [
          "🎛️ Entities — MasteringOrder"
        ],
        "summary": "♻️ Restore a deleted MasteringOrder record",
        "operationId": "restore_MasteringOrder",
        "parameters": [
          {
            "name": "MasteringOrder_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MasteringOrder"
                }
              }
            }
          }
        }
      }
    },
    "/entities/Appointment": {
      "get": {
        "tags": [
          "📅 Entities — Appointment"
        ],
        "summary": "📋 List Appointment records",
        "operationId": "list_Appointment",
        "description": "Retrieve a list of Appointment records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Appointment"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📅 Entities — Appointment"
        ],
        "summary": "✨ Create a Appointment record",
        "operationId": "create_Appointment",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Appointment"
              },
              "example": {
                "client_name": "Example client_name",
                "client_phone": "Example client_phone",
                "service_name": "Example service_name",
                "quoted_price": 0,
                "preferred_date": "Example preferred_date"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Appointment"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📅 Entities — Appointment"
        ],
        "summary": "⚠️ Delete multiple Appointment records",
        "operationId": "delete_many_Appointment",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "client_name": "Example client_name"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Appointment/bulk": {
      "post": {
        "tags": [
          "📅 Entities — Appointment"
        ],
        "summary": "⚡ Bulk create Appointment records",
        "operationId": "bulk_create_Appointment",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Appointment"
                }
              },
              "example": [
                {
                  "client_name": "Example client_name",
                  "client_phone": "Example client_phone",
                  "service_name": "Example service_name",
                  "quoted_price": 0,
                  "preferred_date": "Example preferred_date"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Appointment"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📅 Entities — Appointment"
        ],
        "summary": "🔄 Bulk update Appointment records",
        "operationId": "bulk_update_Appointment",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Appointment"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "client_name": "Example client_name",
                  "client_phone": "Example client_phone",
                  "service_name": "Example service_name",
                  "quoted_price": 0,
                  "preferred_date": "Example preferred_date"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Appointment"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Appointment/update-many": {
      "patch": {
        "tags": [
          "📅 Entities — Appointment"
        ],
        "summary": "🧩 Update many Appointment records by query",
        "operationId": "update_many_Appointment",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "client_name": "Example client_name"
                },
                "data": {
                  "$set": {
                    "client_name": "Example client_name"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Appointment/{Appointment_id}": {
      "get": {
        "tags": [
          "📅 Entities — Appointment"
        ],
        "summary": "🔍 Get a Appointment record by ID",
        "operationId": "get_Appointment",
        "parameters": [
          {
            "name": "Appointment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Appointment"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📅 Entities — Appointment"
        ],
        "summary": "✏️ Update a Appointment record",
        "operationId": "update_Appointment",
        "parameters": [
          {
            "name": "Appointment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Appointment"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Appointment"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📅 Entities — Appointment"
        ],
        "summary": "🗑️ Delete a Appointment record",
        "operationId": "delete_Appointment",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "Appointment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Appointment/{Appointment_id}/restore": {
      "put": {
        "tags": [
          "📅 Entities — Appointment"
        ],
        "summary": "♻️ Restore a deleted Appointment record",
        "operationId": "restore_Appointment",
        "parameters": [
          {
            "name": "Appointment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Appointment"
                }
              }
            }
          }
        }
      }
    },
    "/entities/Service": {
      "get": {
        "tags": [
          "🛠️ Entities — Service"
        ],
        "summary": "📋 List Service records",
        "operationId": "list_Service",
        "description": "Retrieve a list of Service records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Service"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🛠️ Entities — Service"
        ],
        "summary": "✨ Create a Service record",
        "operationId": "create_Service",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Service"
              },
              "example": {
                "service_name": "Example service_name",
                "category": "Junk Removal",
                "base_price": 0
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Service"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🛠️ Entities — Service"
        ],
        "summary": "⚠️ Delete multiple Service records",
        "operationId": "delete_many_Service",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "service_name": "Example service_name"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Service/bulk": {
      "post": {
        "tags": [
          "🛠️ Entities — Service"
        ],
        "summary": "⚡ Bulk create Service records",
        "operationId": "bulk_create_Service",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Service"
                }
              },
              "example": [
                {
                  "service_name": "Example service_name",
                  "category": "Junk Removal",
                  "base_price": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Service"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🛠️ Entities — Service"
        ],
        "summary": "🔄 Bulk update Service records",
        "operationId": "bulk_update_Service",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/Service"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "service_name": "Example service_name",
                  "category": "Junk Removal",
                  "base_price": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Service"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Service/update-many": {
      "patch": {
        "tags": [
          "🛠️ Entities — Service"
        ],
        "summary": "🧩 Update many Service records by query",
        "operationId": "update_many_Service",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "service_name": "Example service_name"
                },
                "data": {
                  "$set": {
                    "service_name": "Example service_name"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Service/{Service_id}": {
      "get": {
        "tags": [
          "🛠️ Entities — Service"
        ],
        "summary": "🔍 Get a Service record by ID",
        "operationId": "get_Service",
        "parameters": [
          {
            "name": "Service_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Service"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🛠️ Entities — Service"
        ],
        "summary": "✏️ Update a Service record",
        "operationId": "update_Service",
        "parameters": [
          {
            "name": "Service_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Service"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Service"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🛠️ Entities — Service"
        ],
        "summary": "🗑️ Delete a Service record",
        "operationId": "delete_Service",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "Service_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/Service/{Service_id}/restore": {
      "put": {
        "tags": [
          "🛠️ Entities — Service"
        ],
        "summary": "♻️ Restore a deleted Service record",
        "operationId": "restore_Service",
        "parameters": [
          {
            "name": "Service_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Service"
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveComment": {
      "get": {
        "tags": [
          "💭 Entities — LiveComment"
        ],
        "summary": "📋 List LiveComment records",
        "operationId": "list_LiveComment",
        "description": "Retrieve a list of LiveComment records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/LiveComment"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "💭 Entities — LiveComment"
        ],
        "summary": "✨ Create a LiveComment record",
        "operationId": "create_LiveComment",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LiveComment"
              },
              "example": {
                "session_id": "Example session_id",
                "guest_name": "Example guest_name",
                "message": "Example message"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LiveComment"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💭 Entities — LiveComment"
        ],
        "summary": "⚠️ Delete multiple LiveComment records",
        "operationId": "delete_many_LiveComment",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "session_id": "Example session_id"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveComment/bulk": {
      "post": {
        "tags": [
          "💭 Entities — LiveComment"
        ],
        "summary": "⚡ Bulk create LiveComment records",
        "operationId": "bulk_create_LiveComment",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/LiveComment"
                }
              },
              "example": [
                {
                  "session_id": "Example session_id",
                  "guest_name": "Example guest_name",
                  "message": "Example message"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/LiveComment"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💭 Entities — LiveComment"
        ],
        "summary": "🔄 Bulk update LiveComment records",
        "operationId": "bulk_update_LiveComment",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/LiveComment"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "session_id": "Example session_id",
                  "guest_name": "Example guest_name",
                  "message": "Example message"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/LiveComment"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveComment/update-many": {
      "patch": {
        "tags": [
          "💭 Entities — LiveComment"
        ],
        "summary": "🧩 Update many LiveComment records by query",
        "operationId": "update_many_LiveComment",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "session_id": "Example session_id"
                },
                "data": {
                  "$set": {
                    "session_id": "Example session_id"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveComment/{LiveComment_id}": {
      "get": {
        "tags": [
          "💭 Entities — LiveComment"
        ],
        "summary": "🔍 Get a LiveComment record by ID",
        "operationId": "get_LiveComment",
        "parameters": [
          {
            "name": "LiveComment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LiveComment"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💭 Entities — LiveComment"
        ],
        "summary": "✏️ Update a LiveComment record",
        "operationId": "update_LiveComment",
        "parameters": [
          {
            "name": "LiveComment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LiveComment"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LiveComment"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💭 Entities — LiveComment"
        ],
        "summary": "🗑️ Delete a LiveComment record",
        "operationId": "delete_LiveComment",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "LiveComment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LiveComment/{LiveComment_id}/restore": {
      "put": {
        "tags": [
          "💭 Entities — LiveComment"
        ],
        "summary": "♻️ Restore a deleted LiveComment record",
        "operationId": "restore_LiveComment",
        "parameters": [
          {
            "name": "LiveComment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LiveComment"
                }
              }
            }
          }
        }
      }
    },
    "/entities/TrackComment": {
      "get": {
        "tags": [
          "💬 Entities — TrackComment"
        ],
        "summary": "📋 List TrackComment records",
        "operationId": "list_TrackComment",
        "description": "Retrieve a list of TrackComment records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/TrackComment"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "💬 Entities — TrackComment"
        ],
        "summary": "✨ Create a TrackComment record",
        "operationId": "create_TrackComment",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/TrackComment"
              },
              "example": {
                "track_id": "Example track_id",
                "author_email": "Example author_email",
                "content": "Example content"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/TrackComment"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💬 Entities — TrackComment"
        ],
        "summary": "⚠️ Delete multiple TrackComment records",
        "operationId": "delete_many_TrackComment",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "track_id": "Example track_id"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/TrackComment/bulk": {
      "post": {
        "tags": [
          "💬 Entities — TrackComment"
        ],
        "summary": "⚡ Bulk create TrackComment records",
        "operationId": "bulk_create_TrackComment",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/TrackComment"
                }
              },
              "example": [
                {
                  "track_id": "Example track_id",
                  "author_email": "Example author_email",
                  "content": "Example content"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/TrackComment"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💬 Entities — TrackComment"
        ],
        "summary": "🔄 Bulk update TrackComment records",
        "operationId": "bulk_update_TrackComment",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/TrackComment"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "track_id": "Example track_id",
                  "author_email": "Example author_email",
                  "content": "Example content"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/TrackComment"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/TrackComment/update-many": {
      "patch": {
        "tags": [
          "💬 Entities — TrackComment"
        ],
        "summary": "🧩 Update many TrackComment records by query",
        "operationId": "update_many_TrackComment",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "track_id": "Example track_id"
                },
                "data": {
                  "$set": {
                    "track_id": "Example track_id"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/TrackComment/{TrackComment_id}": {
      "get": {
        "tags": [
          "💬 Entities — TrackComment"
        ],
        "summary": "🔍 Get a TrackComment record by ID",
        "operationId": "get_TrackComment",
        "parameters": [
          {
            "name": "TrackComment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/TrackComment"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "💬 Entities — TrackComment"
        ],
        "summary": "✏️ Update a TrackComment record",
        "operationId": "update_TrackComment",
        "parameters": [
          {
            "name": "TrackComment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/TrackComment"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/TrackComment"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "💬 Entities — TrackComment"
        ],
        "summary": "🗑️ Delete a TrackComment record",
        "operationId": "delete_TrackComment",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "TrackComment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/TrackComment/{TrackComment_id}/restore": {
      "put": {
        "tags": [
          "💬 Entities — TrackComment"
        ],
        "summary": "♻️ Restore a deleted TrackComment record",
        "operationId": "restore_TrackComment",
        "parameters": [
          {
            "name": "TrackComment_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/TrackComment"
                }
              }
            }
          }
        }
      }
    },
    "/entities/TrackLike": {
      "get": {
        "tags": [
          "❤️ Entities — TrackLike"
        ],
        "summary": "📋 List TrackLike records",
        "operationId": "list_TrackLike",
        "description": "Retrieve a list of TrackLike records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/TrackLike"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "❤️ Entities — TrackLike"
        ],
        "summary": "✨ Create a TrackLike record",
        "operationId": "create_TrackLike",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/TrackLike"
              },
              "example": {
                "track_id": "Example track_id",
                "user_email": "Example user_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/TrackLike"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "❤️ Entities — TrackLike"
        ],
        "summary": "⚠️ Delete multiple TrackLike records",
        "operationId": "delete_many_TrackLike",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "track_id": "Example track_id"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/TrackLike/bulk": {
      "post": {
        "tags": [
          "❤️ Entities — TrackLike"
        ],
        "summary": "⚡ Bulk create TrackLike records",
        "operationId": "bulk_create_TrackLike",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/TrackLike"
                }
              },
              "example": [
                {
                  "track_id": "Example track_id",
                  "user_email": "Example user_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/TrackLike"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "❤️ Entities — TrackLike"
        ],
        "summary": "🔄 Bulk update TrackLike records",
        "operationId": "bulk_update_TrackLike",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/TrackLike"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "track_id": "Example track_id",
                  "user_email": "Example user_email"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/TrackLike"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/TrackLike/update-many": {
      "patch": {
        "tags": [
          "❤️ Entities — TrackLike"
        ],
        "summary": "🧩 Update many TrackLike records by query",
        "operationId": "update_many_TrackLike",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "track_id": "Example track_id"
                },
                "data": {
                  "$set": {
                    "track_id": "Example track_id"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/TrackLike/{TrackLike_id}": {
      "get": {
        "tags": [
          "❤️ Entities — TrackLike"
        ],
        "summary": "🔍 Get a TrackLike record by ID",
        "operationId": "get_TrackLike",
        "parameters": [
          {
            "name": "TrackLike_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/TrackLike"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "❤️ Entities — TrackLike"
        ],
        "summary": "✏️ Update a TrackLike record",
        "operationId": "update_TrackLike",
        "parameters": [
          {
            "name": "TrackLike_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/TrackLike"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/TrackLike"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "❤️ Entities — TrackLike"
        ],
        "summary": "🗑️ Delete a TrackLike record",
        "operationId": "delete_TrackLike",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "TrackLike_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/TrackLike/{TrackLike_id}/restore": {
      "put": {
        "tags": [
          "❤️ Entities — TrackLike"
        ],
        "summary": "♻️ Restore a deleted TrackLike record",
        "operationId": "restore_TrackLike",
        "parameters": [
          {
            "name": "TrackLike_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/TrackLike"
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPUnlock": {
      "get": {
        "tags": [
          "🔓 Entities — WWPUnlock"
        ],
        "summary": "📋 List WWPUnlock records",
        "operationId": "list_WWPUnlock",
        "description": "Retrieve a list of WWPUnlock records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPUnlock"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🔓 Entities — WWPUnlock"
        ],
        "summary": "✨ Create a WWPUnlock record",
        "operationId": "create_WWPUnlock",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WWPUnlock"
              },
              "example": {
                "post_id": "Example post_id",
                "creator_email": "Example creator_email",
                "fan_email": "Example fan_email",
                "amount": 0
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPUnlock"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🔓 Entities — WWPUnlock"
        ],
        "summary": "⚠️ Delete multiple WWPUnlock records",
        "operationId": "delete_many_WWPUnlock",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "post_id": "Example post_id"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPUnlock/bulk": {
      "post": {
        "tags": [
          "🔓 Entities — WWPUnlock"
        ],
        "summary": "⚡ Bulk create WWPUnlock records",
        "operationId": "bulk_create_WWPUnlock",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/WWPUnlock"
                }
              },
              "example": [
                {
                  "post_id": "Example post_id",
                  "creator_email": "Example creator_email",
                  "fan_email": "Example fan_email",
                  "amount": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPUnlock"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🔓 Entities — WWPUnlock"
        ],
        "summary": "🔄 Bulk update WWPUnlock records",
        "operationId": "bulk_update_WWPUnlock",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/WWPUnlock"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "post_id": "Example post_id",
                  "creator_email": "Example creator_email",
                  "fan_email": "Example fan_email",
                  "amount": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/WWPUnlock"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPUnlock/update-many": {
      "patch": {
        "tags": [
          "🔓 Entities — WWPUnlock"
        ],
        "summary": "🧩 Update many WWPUnlock records by query",
        "operationId": "update_many_WWPUnlock",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "post_id": "Example post_id"
                },
                "data": {
                  "$set": {
                    "post_id": "Example post_id"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPUnlock/{WWPUnlock_id}": {
      "get": {
        "tags": [
          "🔓 Entities — WWPUnlock"
        ],
        "summary": "🔍 Get a WWPUnlock record by ID",
        "operationId": "get_WWPUnlock",
        "parameters": [
          {
            "name": "WWPUnlock_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPUnlock"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🔓 Entities — WWPUnlock"
        ],
        "summary": "✏️ Update a WWPUnlock record",
        "operationId": "update_WWPUnlock",
        "parameters": [
          {
            "name": "WWPUnlock_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/WWPUnlock"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPUnlock"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🔓 Entities — WWPUnlock"
        ],
        "summary": "🗑️ Delete a WWPUnlock record",
        "operationId": "delete_WWPUnlock",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "WWPUnlock_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/WWPUnlock/{WWPUnlock_id}/restore": {
      "put": {
        "tags": [
          "🔓 Entities — WWPUnlock"
        ],
        "summary": "♻️ Restore a deleted WWPUnlock record",
        "operationId": "restore_WWPUnlock",
        "parameters": [
          {
            "name": "WWPUnlock_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/WWPUnlock"
                }
              }
            }
          }
        }
      }
    },
    "/entities/LivePass": {
      "get": {
        "tags": [
          "🎟️ Entities — LivePass"
        ],
        "summary": "📋 List LivePass records",
        "operationId": "list_LivePass",
        "description": "Retrieve a list of LivePass records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/LivePass"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "🎟️ Entities — LivePass"
        ],
        "summary": "✨ Create a LivePass record",
        "operationId": "create_LivePass",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LivePass"
              },
              "example": {
                "session_id": "Example session_id",
                "host_email": "Example host_email",
                "fan_email": "Example fan_email",
                "amount": 0
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LivePass"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎟️ Entities — LivePass"
        ],
        "summary": "⚠️ Delete multiple LivePass records",
        "operationId": "delete_many_LivePass",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "session_id": "Example session_id"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LivePass/bulk": {
      "post": {
        "tags": [
          "🎟️ Entities — LivePass"
        ],
        "summary": "⚡ Bulk create LivePass records",
        "operationId": "bulk_create_LivePass",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/LivePass"
                }
              },
              "example": [
                {
                  "session_id": "Example session_id",
                  "host_email": "Example host_email",
                  "fan_email": "Example fan_email",
                  "amount": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/LivePass"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎟️ Entities — LivePass"
        ],
        "summary": "🔄 Bulk update LivePass records",
        "operationId": "bulk_update_LivePass",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/LivePass"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "session_id": "Example session_id",
                  "host_email": "Example host_email",
                  "fan_email": "Example fan_email",
                  "amount": 0
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/LivePass"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LivePass/update-many": {
      "patch": {
        "tags": [
          "🎟️ Entities — LivePass"
        ],
        "summary": "🧩 Update many LivePass records by query",
        "operationId": "update_many_LivePass",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "session_id": "Example session_id"
                },
                "data": {
                  "$set": {
                    "session_id": "Example session_id"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LivePass/{LivePass_id}": {
      "get": {
        "tags": [
          "🎟️ Entities — LivePass"
        ],
        "summary": "🔍 Get a LivePass record by ID",
        "operationId": "get_LivePass",
        "parameters": [
          {
            "name": "LivePass_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LivePass"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "🎟️ Entities — LivePass"
        ],
        "summary": "✏️ Update a LivePass record",
        "operationId": "update_LivePass",
        "parameters": [
          {
            "name": "LivePass_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LivePass"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LivePass"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "🎟️ Entities — LivePass"
        ],
        "summary": "🗑️ Delete a LivePass record",
        "operationId": "delete_LivePass",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "LivePass_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/LivePass/{LivePass_id}/restore": {
      "put": {
        "tags": [
          "🎟️ Entities — LivePass"
        ],
        "summary": "♻️ Restore a deleted LivePass record",
        "operationId": "restore_LivePass",
        "parameters": [
          {
            "name": "LivePass_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LivePass"
                }
              }
            }
          }
        }
      }
    },
    "/entities/JayStory": {
      "get": {
        "tags": [
          "📖 Entities — JayStory"
        ],
        "summary": "📋 List JayStory records",
        "operationId": "list_JayStory",
        "description": "Retrieve a list of JayStory records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/JayStory"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📖 Entities — JayStory"
        ],
        "summary": "✨ Create a JayStory record",
        "operationId": "create_JayStory",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/JayStory"
              },
              "example": {
                "author_email": "Example author_email",
                "media_url": "Example media_url"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/JayStory"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📖 Entities — JayStory"
        ],
        "summary": "⚠️ Delete multiple JayStory records",
        "operationId": "delete_many_JayStory",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "author_email": "Example author_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/JayStory/bulk": {
      "post": {
        "tags": [
          "📖 Entities — JayStory"
        ],
        "summary": "⚡ Bulk create JayStory records",
        "operationId": "bulk_create_JayStory",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/JayStory"
                }
              },
              "example": [
                {
                  "author_email": "Example author_email",
                  "media_url": "Example media_url"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/JayStory"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📖 Entities — JayStory"
        ],
        "summary": "🔄 Bulk update JayStory records",
        "operationId": "bulk_update_JayStory",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/JayStory"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "author_email": "Example author_email",
                  "media_url": "Example media_url"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/JayStory"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/JayStory/update-many": {
      "patch": {
        "tags": [
          "📖 Entities — JayStory"
        ],
        "summary": "🧩 Update many JayStory records by query",
        "operationId": "update_many_JayStory",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "author_email": "Example author_email"
                },
                "data": {
                  "$set": {
                    "author_email": "Example author_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/JayStory/{JayStory_id}": {
      "get": {
        "tags": [
          "📖 Entities — JayStory"
        ],
        "summary": "🔍 Get a JayStory record by ID",
        "operationId": "get_JayStory",
        "parameters": [
          {
            "name": "JayStory_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/JayStory"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📖 Entities — JayStory"
        ],
        "summary": "✏️ Update a JayStory record",
        "operationId": "update_JayStory",
        "parameters": [
          {
            "name": "JayStory_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/JayStory"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/JayStory"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📖 Entities — JayStory"
        ],
        "summary": "🗑️ Delete a JayStory record",
        "operationId": "delete_JayStory",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "JayStory_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/JayStory/{JayStory_id}/restore": {
      "put": {
        "tags": [
          "📖 Entities — JayStory"
        ],
        "summary": "♻️ Restore a deleted JayStory record",
        "operationId": "restore_JayStory",
        "parameters": [
          {
            "name": "JayStory_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/JayStory"
                }
              }
            }
          }
        }
      }
    },
    "/entities/NotificationLog": {
      "get": {
        "tags": [
          "📬 Entities — NotificationLog"
        ],
        "summary": "📋 List NotificationLog records",
        "operationId": "list_NotificationLog",
        "description": "Retrieve a list of NotificationLog records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/NotificationLog"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📬 Entities — NotificationLog"
        ],
        "summary": "✨ Create a NotificationLog record",
        "operationId": "create_NotificationLog",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/NotificationLog"
              },
              "example": {
                "title": "Example title",
                "body": "Example body"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/NotificationLog"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📬 Entities — NotificationLog"
        ],
        "summary": "⚠️ Delete multiple NotificationLog records",
        "operationId": "delete_many_NotificationLog",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "title": "Example title"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/NotificationLog/bulk": {
      "post": {
        "tags": [
          "📬 Entities — NotificationLog"
        ],
        "summary": "⚡ Bulk create NotificationLog records",
        "operationId": "bulk_create_NotificationLog",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/NotificationLog"
                }
              },
              "example": [
                {
                  "title": "Example title",
                  "body": "Example body"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/NotificationLog"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📬 Entities — NotificationLog"
        ],
        "summary": "🔄 Bulk update NotificationLog records",
        "operationId": "bulk_update_NotificationLog",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/NotificationLog"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "title": "Example title",
                  "body": "Example body"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/NotificationLog"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/NotificationLog/update-many": {
      "patch": {
        "tags": [
          "📬 Entities — NotificationLog"
        ],
        "summary": "🧩 Update many NotificationLog records by query",
        "operationId": "update_many_NotificationLog",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "title": "Example title"
                },
                "data": {
                  "$set": {
                    "title": "Example title"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/NotificationLog/{NotificationLog_id}": {
      "get": {
        "tags": [
          "📬 Entities — NotificationLog"
        ],
        "summary": "🔍 Get a NotificationLog record by ID",
        "operationId": "get_NotificationLog",
        "parameters": [
          {
            "name": "NotificationLog_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/NotificationLog"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📬 Entities — NotificationLog"
        ],
        "summary": "✏️ Update a NotificationLog record",
        "operationId": "update_NotificationLog",
        "parameters": [
          {
            "name": "NotificationLog_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/NotificationLog"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/NotificationLog"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📬 Entities — NotificationLog"
        ],
        "summary": "🗑️ Delete a NotificationLog record",
        "operationId": "delete_NotificationLog",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "NotificationLog_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/NotificationLog/{NotificationLog_id}/restore": {
      "put": {
        "tags": [
          "📬 Entities — NotificationLog"
        ],
        "summary": "♻️ Restore a deleted NotificationLog record",
        "operationId": "restore_NotificationLog",
        "parameters": [
          {
            "name": "NotificationLog_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/NotificationLog"
                }
              }
            }
          }
        }
      }
    },
    "/entities/PushSubscription": {
      "get": {
        "tags": [
          "📲 Entities — PushSubscription"
        ],
        "summary": "📋 List PushSubscription records",
        "operationId": "list_PushSubscription",
        "description": "Retrieve a list of PushSubscription records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/PushSubscription"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "📲 Entities — PushSubscription"
        ],
        "summary": "✨ Create a PushSubscription record",
        "operationId": "create_PushSubscription",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/PushSubscription"
              },
              "example": {
                "user_email": "Example user_email",
                "endpoint": "Example endpoint",
                "p256dh": "Example p256dh",
                "auth": "Example auth"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/PushSubscription"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📲 Entities — PushSubscription"
        ],
        "summary": "⚠️ Delete multiple PushSubscription records",
        "operationId": "delete_many_PushSubscription",
        "description": "**Warning:** Passing an empty `{}` query will delete ALL records in this entity.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Query filter to match records to delete"
              },
              "example": {
                "user_email": "Example user_email"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "deleted": {
                      "type": "integer"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/PushSubscription/bulk": {
      "post": {
        "tags": [
          "📲 Entities — PushSubscription"
        ],
        "summary": "⚡ Bulk create PushSubscription records",
        "operationId": "bulk_create_PushSubscription",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/PushSubscription"
                }
              },
              "example": [
                {
                  "user_email": "Example user_email",
                  "endpoint": "Example endpoint",
                  "p256dh": "Example p256dh",
                  "auth": "Example auth"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of created records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/PushSubscription"
                  }
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📲 Entities — PushSubscription"
        ],
        "summary": "🔄 Bulk update PushSubscription records",
        "operationId": "bulk_update_PushSubscription",
        "description": "Each item must include an 'id' field along with the fields to update.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "array",
                "items": {
                  "$ref": "#/components/schemas/PushSubscription"
                }
              },
              "example": [
                {
                  "id": "<record_id>",
                  "user_email": "Example user_email",
                  "endpoint": "Example endpoint",
                  "p256dh": "Example p256dh",
                  "auth": "Example auth"
                }
              ]
            }
          }
        },
        "responses": {
          "200": {
            "description": "List of updated records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/PushSubscription"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/PushSubscription/update-many": {
      "patch": {
        "tags": [
          "📲 Entities — PushSubscription"
        ],
        "summary": "🧩 Update many PushSubscription records by query",
        "operationId": "update_many_PushSubscription",
        "description": "Update multiple records matching a query filter. Supports MongoDB update operators ($set, $inc, $push, $pull).",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "query",
                  "data"
                ],
                "properties": {
                  "query": {
                    "type": "object",
                    "description": "Query filter to match records"
                  },
                  "data": {
                    "type": "object",
                    "description": "Update operations to apply"
                  }
                }
              },
              "example": {
                "query": {
                  "user_email": "Example user_email"
                },
                "data": {
                  "$set": {
                    "user_email": "Example user_email"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Update result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "updated": {
                      "type": "integer"
                    },
                    "has_more": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/PushSubscription/{PushSubscription_id}": {
      "get": {
        "tags": [
          "📲 Entities — PushSubscription"
        ],
        "summary": "🔍 Get a PushSubscription record by ID",
        "operationId": "get_PushSubscription",
        "parameters": [
          {
            "name": "PushSubscription_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/PushSubscription"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "📲 Entities — PushSubscription"
        ],
        "summary": "✏️ Update a PushSubscription record",
        "operationId": "update_PushSubscription",
        "parameters": [
          {
            "name": "PushSubscription_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/PushSubscription"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/PushSubscription"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "📲 Entities — PushSubscription"
        ],
        "summary": "🗑️ Delete a PushSubscription record",
        "operationId": "delete_PushSubscription",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "PushSubscription_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/entities/PushSubscription/{PushSubscription_id}/restore": {
      "put": {
        "tags": [
          "📲 Entities — PushSubscription"
        ],
        "summary": "♻️ Restore a deleted PushSubscription record",
        "operationId": "restore_PushSubscription",
        "parameters": [
          {
            "name": "PushSubscription_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Restored record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/PushSubscription"
                }
              }
            }
          }
        }
      }
    },
    "/entities/User": {
      "get": {
        "tags": [
          "👤 Entities — User"
        ],
        "summary": "📋 List User records",
        "operationId": "list_User",
        "description": "Retrieve a list of User records with optional filtering, sorting, and pagination.",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "JSON query filter, e.g. {\"status\":\"active\"}"
          },
          {
            "name": "limit",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 100
            },
            "description": "Maximum number of records to return"
          },
          {
            "name": "skip",
            "in": "query",
            "schema": {
              "type": "integer",
              "default": 0
            },
            "description": "Number of records to skip (pagination)"
          },
          {
            "name": "sort_by",
            "in": "query",
            "schema": {
              "type": "string"
            },
            "description": "Field name to sort by. Prefix with '-' for descending order, e.g. -created_date"
          }
        ],
        "responses": {
          "200": {
            "description": "List of records",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/User"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "👤 Entities — User"
        ],
        "summary": "✨ Create a User record",
        "operationId": "create_User",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/User"
              },
              "example": {
                "email": "Example email",
                "full_name": "Example full_name",
                "bio": "Example bio",
                "profile_picture_url": "Example profile_picture_url",
                "phone": "Example phone"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/User"
                }
              }
            }
          }
        }
      }
    },
    "/entities/User/{User_id}": {
      "get": {
        "tags": [
          "👤 Entities — User"
        ],
        "summary": "🔍 Get a User record by ID",
        "operationId": "get_User",
        "parameters": [
          {
            "name": "User_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "The record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/User"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "👤 Entities — User"
        ],
        "summary": "✏️ Update a User record",
        "operationId": "update_User",
        "parameters": [
          {
            "name": "User_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/User"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Updated record",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/User"
                }
              }
            }
          }
        }
      },
      "delete": {
        "tags": [
          "👤 Entities — User"
        ],
        "summary": "🗑️ Delete a User record",
        "operationId": "delete_User",
        "description": "Soft-deletes the record. Use the restore endpoint to undo.",
        "parameters": [
          {
            "name": "User_id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "string"
            },
            "description": "Record ID"
          }
        ],
        "responses": {
          "200": {
            "description": "Deletion result",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/functions/createHolyAICheckout": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'createHolyAICheckout'",
        "operationId": "invoke_function_createHolyAICheckout",
        "description": "Calls the deployed backend function 'createHolyAICheckout'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/stripeWebhook": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'stripeWebhook'",
        "operationId": "invoke_function_stripeWebhook",
        "description": "Calls the deployed backend function 'stripeWebhook'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/createApplePayCheckout": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'createApplePayCheckout'",
        "operationId": "invoke_function_createApplePayCheckout",
        "description": "Calls the deployed backend function 'createApplePayCheckout'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/createMasteringCheckout": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'createMasteringCheckout'",
        "operationId": "invoke_function_createMasteringCheckout",
        "description": "Calls the deployed backend function 'createMasteringCheckout'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/completeAutomatedMastering": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'completeAutomatedMastering'",
        "operationId": "invoke_function_completeAutomatedMastering",
        "description": "Calls the deployed backend function 'completeAutomatedMastering'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/confirmMasteringCheckout": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'confirmMasteringCheckout'",
        "operationId": "invoke_function_confirmMasteringCheckout",
        "description": "Calls the deployed backend function 'confirmMasteringCheckout'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/appointmentSignPay": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'appointmentSignPay'",
        "operationId": "invoke_function_appointmentSignPay",
        "description": "Calls the deployed backend function 'appointmentSignPay'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/sendAppointmentPaymentRequest": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'sendAppointmentPaymentRequest'",
        "operationId": "invoke_function_sendAppointmentPaymentRequest",
        "description": "Calls the deployed backend function 'sendAppointmentPaymentRequest'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/notifyAllUsersLive": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'notifyAllUsersLive'",
        "operationId": "invoke_function_notifyAllUsersLive",
        "description": "Calls the deployed backend function 'notifyAllUsersLive'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/createTrackComment": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'createTrackComment'",
        "operationId": "invoke_function_createTrackComment",
        "description": "Calls the deployed backend function 'createTrackComment'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/toggleTrackLike": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'toggleTrackLike'",
        "operationId": "invoke_function_toggleTrackLike",
        "description": "Calls the deployed backend function 'toggleTrackLike'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/notifyNewTrackReleases": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'notifyNewTrackReleases'",
        "operationId": "invoke_function_notifyNewTrackReleases",
        "description": "Calls the deployed backend function 'notifyNewTrackReleases'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/downloadProfile": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'downloadProfile'",
        "operationId": "invoke_function_downloadProfile",
        "description": "Calls the deployed backend function 'downloadProfile'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/getPushConfig": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'getPushConfig'",
        "operationId": "invoke_function_getPushConfig",
        "description": "Calls the deployed backend function 'getPushConfig'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    },
    "/functions/sendBroadcast": {
      "post": {
        "tags": [
          "⚡ Backend Functions"
        ],
        "summary": "🚀 Invoke 'sendBroadcast'",
        "operationId": "invoke_function_sendBroadcast",
        "description": "Calls the deployed backend function 'sendBroadcast'. Accepts any HTTP method (GET, POST, PUT, DELETE, etc.) — the method and payload are forwarded to the function. POST with a JSON body is shown here as the most common pattern.\n\n**Authentication:** Backend functions don't use the API's personal access token. All request headers (including `Authorization`) are forwarded to the function as-is — the function code handles its own authentication.",
        "security": [],
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "description": "Payload to pass to the function"
              },
              "example": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "Function response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "404": {
            "description": "Function not found or not deployed"
          }
        }
      }
    }
  },
  "components": {
    "securitySchemes": {
      "PersonalAccessTokenAuth": {
        "type": "http",
        "scheme": "bearer",
        "description": "🔑 **Personal Access Token** sent in the `Authorization: Bearer <token>` header. Generate one in workspace settings under **Secrets → Personal access tokens** for the workspace and apps it should reach.",
        "bearerFormat": "Personal Access Token"
      }
    },
    "schemas": {
      "Ebook": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "description": "Ebook title"
          },
          "description": {
            "type": "string",
            "description": "Ebook description"
          },
          "price": {
            "type": "number",
            "description": "Price in dollars"
          },
          "cover_image_url": {
            "type": "string",
            "description": "Cover image URL"
          },
          "file_url": {
            "type": "string",
            "description": "PDF file URL"
          },
          "payment_link": {
            "type": "string",
            "description": "Payment checkout URL (Stripe, PayPal, Gumroad, etc.)"
          },
          "category": {
            "type": "string",
            "enum": [
              "faith",
              "personal_growth",
              "bible_study",
              "devotional",
              "other"
            ],
            "default": "faith"
          },
          "purchases": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "description": "List of user emails who purchased",
            "default": []
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "title",
          "price"
        ],
        "description": "Ebook entity"
      },
      "AdminNotification": {
        "type": "object",
        "properties": {
          "type": {
            "type": "string",
            "enum": [
              "new_user",
              "profile_update",
              "live_started",
              "report",
              "new_release"
            ],
            "description": "Notification type"
          },
          "title": {
            "type": "string",
            "description": "Notification title"
          },
          "message": {
            "type": "string",
            "description": "Notification message"
          },
          "user_email": {
            "type": "string",
            "description": "Related user email"
          },
          "user_name": {
            "type": "string",
            "description": "Related user name"
          },
          "read": {
            "type": "boolean",
            "description": "Whether admin has read this",
            "default": false
          },
          "meta": {
            "type": "object",
            "description": "Extra metadata"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "type",
          "title",
          "message"
        ],
        "description": "AdminNotification entity"
      },
      "MusicTrack": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "description": "Track title"
          },
          "artist_email": {
            "type": "string",
            "description": "Artist email"
          },
          "artist_name": {
            "type": "string",
            "description": "Artist name"
          },
          "album_name": {
            "type": "string",
            "description": "Album or Single name"
          },
          "track_type": {
            "type": "string",
            "enum": [
              "single",
              "album"
            ],
            "description": "Track type",
            "default": "single"
          },
          "cover_image_url": {
            "type": "string",
            "description": "Cover art URL"
          },
          "audio_file_url": {
            "type": "string",
            "description": "Audio file URL"
          },
          "price": {
            "type": "number",
            "description": "Price to unlock in dollars"
          },
          "payment_link": {
            "type": "string",
            "description": "Stripe or Cash App payment link"
          },
          "payment_type": {
            "type": "string",
            "enum": [
              "stripe",
              "cashapp",
              "other"
            ],
            "description": "Payment provider type",
            "default": "stripe"
          },
          "stream_count": {
            "type": "number",
            "description": "Total streams",
            "default": 0
          },
          "revenue": {
            "type": "number",
            "description": "Total revenue earned",
            "default": 0
          },
          "purchasers": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "description": "List of user emails who purchased",
            "default": []
          },
          "duration": {
            "type": "string",
            "description": "Track duration (e.g., 3:45)"
          },
          "genre": {
            "type": "string",
            "description": "Music genre"
          },
          "is_playable": {
            "type": "boolean",
            "description": "Whether listeners can play this track now (false = coming soon / unreleased)",
            "default": true
          },
          "is_free": {
            "type": "boolean",
            "description": "Whether this track is free for ALL users (admin samples / previews)",
            "default": false
          },
          "trim_start": {
            "type": "number",
            "description": "Seconds of silence trimmed from the beginning (playback starts here)",
            "default": 0
          },
          "trim_end": {
            "type": "number",
            "description": "Seconds of silence trimmed from the end (playback stops this many seconds before the end)",
            "default": 0
          },
          "bpm": {
            "type": "number",
            "description": "Detected tempo in beats per minute (used for beat-aligned crossfade transitions)"
          },
          "musical_key": {
            "type": "string",
            "description": "Detected musical key (e.g., C major, A minor) used for harmonic crossfade matching"
          },
          "lyrics": {
            "type": "string",
            "description": "Auto-generated lyrics/transcript so listeners can read and follow along with the waveform"
          },
          "display_order": {
            "type": "number",
            "description": "Artist-chosen position for how this track lists on the web. Lower numbers show first; leave blank to fall back to newest first."
          },
          "release_notified": {
            "type": "boolean",
            "description": "Whether the new-release worker has already emailed and notified listeners about this track",
            "default": false
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "title",
          "artist_email",
          "audio_file_url",
          "price"
        ],
        "description": "MusicTrack entity"
      },
      "MrMafiaTribute": {
        "type": "object",
        "properties": {
          "user_email": {
            "type": "string",
            "description": "Email of user posting tribute"
          },
          "user_name": {
            "type": "string",
            "description": "Name of user posting tribute"
          },
          "tribute_message": {
            "type": "string",
            "description": "Honorable message about the Godfather"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "user_email",
          "user_name",
          "tribute_message"
        ],
        "description": "MrMafiaTribute entity"
      },
      "Message": {
        "type": "object",
        "properties": {
          "sender_email": {
            "type": "string"
          },
          "sender_name": {
            "type": "string"
          },
          "receiver_email": {
            "type": "string"
          },
          "content": {
            "type": "string"
          },
          "media_url": {
            "type": "string",
            "description": "URL for image, video or file attachment"
          },
          "media_type": {
            "type": "string",
            "enum": [
              "image",
              "video",
              "file"
            ],
            "description": "Type of media attachment"
          },
          "read": {
            "type": "boolean",
            "default": false
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "sender_email",
          "receiver_email",
          "content"
        ],
        "description": "Message entity"
      },
      "VerificationRequest": {
        "type": "object",
        "properties": {
          "user_email": {
            "type": "string",
            "description": "Email of user requesting verification"
          },
          "user_name": {
            "type": "string",
            "description": "Name of user requesting verification"
          },
          "reason": {
            "type": "string",
            "description": "Why they want to be verified"
          },
          "status": {
            "type": "string",
            "enum": [
              "pending",
              "approved",
              "declined",
              "requires_payment"
            ],
            "description": "Request status",
            "default": "pending"
          },
          "payment_completed": {
            "type": "boolean",
            "description": "Whether payment was completed for paid verification",
            "default": false
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "user_email",
          "reason"
        ],
        "description": "VerificationRequest entity"
      },
      "WWPApplication": {
        "type": "object",
        "properties": {
          "applicant_email": {
            "type": "string",
            "description": "Email of the person applying"
          },
          "legal_name": {
            "type": "string",
            "description": "Full legal name on the applicant's government ID"
          },
          "date_of_birth": {
            "type": "string",
            "description": "Applicant date of birth (must be 18 or older)",
            "format": "date"
          },
          "phone": {
            "type": "string",
            "description": "Applicant phone number"
          },
          "address": {
            "type": "string",
            "description": "Street address"
          },
          "city_state_zip": {
            "type": "string",
            "description": "City, State, Zip"
          },
          "id_type": {
            "type": "string",
            "enum": [
              "drivers_license",
              "state_id",
              "passport"
            ],
            "description": "Type of government ID supplied"
          },
          "id_number": {
            "type": "string",
            "description": "Government ID number"
          },
          "id_expiration": {
            "type": "string",
            "description": "ID expiration date",
            "format": "date"
          },
          "stage_name": {
            "type": "string",
            "description": "Creator name the applicant will publish under"
          },
          "content_types": {
            "type": "string",
            "description": "What the applicant intends to publish"
          },
          "signature": {
            "type": "string",
            "description": "Typed signature of the applicant"
          },
          "signature_date": {
            "type": "string",
            "description": "Date the applicant signed",
            "format": "date"
          },
          "consent_adult": {
            "type": "boolean",
            "description": "Applicant confirmed they are 18 years of age or older",
            "default": false
          },
          "consent_responsibility": {
            "type": "boolean",
            "description": "Applicant accepted full responsibility for their own actions and content",
            "default": false
          },
          "consent_terms": {
            "type": "boolean",
            "description": "Applicant agreed to the community guidelines and the platform rules",
            "default": false
          },
          "status": {
            "type": "string",
            "enum": [
              "pending",
              "approved",
              "rejected"
            ],
            "description": "Review status of the application",
            "default": "pending"
          },
          "admin_notes": {
            "type": "string",
            "description": "Admin notes for the review decision"
          },
          "reviewed_by": {
            "type": "string",
            "description": "Admin email that reviewed this application"
          },
          "reviewed_date": {
            "type": "string",
            "description": "When the application was reviewed",
            "format": "date-time"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "applicant_email",
          "legal_name",
          "date_of_birth",
          "phone",
          "address",
          "id_type",
          "id_number",
          "stage_name",
          "signature",
          "signature_date",
          "consent_adult",
          "consent_responsibility",
          "consent_terms"
        ],
        "description": "WWPApplication entity"
      },
      "MarketplaceItem": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "description": "Item title"
          },
          "description": {
            "type": "string",
            "description": "Item description"
          },
          "price": {
            "type": "number",
            "description": "Price in dollars"
          },
          "image_url": {
            "type": "string",
            "description": "Item image URL"
          },
          "payment_link": {
            "type": "string",
            "description": "Seller's Stripe or Cash App payment link"
          },
          "payment_type": {
            "type": "string",
            "enum": [
              "stripe",
              "cashapp",
              "other"
            ],
            "description": "Payment provider type",
            "default": "stripe"
          },
          "category": {
            "type": "string",
            "enum": [
              "electronics",
              "furniture",
              "clothing",
              "books",
              "sports",
              "other"
            ],
            "default": "other"
          },
          "condition": {
            "type": "string",
            "enum": [
              "new",
              "like_new",
              "good",
              "fair"
            ],
            "default": "good"
          },
          "seller_email": {
            "type": "string",
            "description": "Seller email"
          },
          "seller_name": {
            "type": "string",
            "description": "Seller name"
          },
          "location": {
            "type": "string",
            "description": "Location/City"
          },
          "status": {
            "type": "string",
            "enum": [
              "active",
              "sold",
              "removed"
            ],
            "default": "active"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "title",
          "price",
          "seller_email"
        ],
        "description": "MarketplaceItem entity"
      },
      "HolyAISubscription": {
        "type": "object",
        "properties": {
          "user_email": {
            "type": "string",
            "description": "Email of subscribed user"
          },
          "payment_link": {
            "type": "string",
            "description": "Payment link for subscription"
          },
          "subscription_status": {
            "type": "string",
            "enum": [
              "active",
              "pending",
              "cancelled"
            ],
            "description": "Subscription status",
            "default": "pending"
          },
          "monthly_price": {
            "type": "number",
            "description": "Monthly subscription price",
            "default": 20
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "user_email"
        ],
        "description": "HolyAISubscription entity"
      },
      "WWPCreator": {
        "type": "object",
        "properties": {
          "creator_email": {
            "type": "string",
            "description": "Email of the approved creator"
          },
          "creator_name": {
            "type": "string",
            "description": "Approved publishing name"
          },
          "application_id": {
            "type": "string",
            "description": "ID of the approved application this came from"
          },
          "is_approved": {
            "type": "boolean",
            "description": "Whether this creator currently has approval",
            "default": true
          },
          "approved_date": {
            "type": "string",
            "description": "When this creator was approved",
            "format": "date-time"
          },
          "approved_by": {
            "type": "string",
            "description": "Admin email that approved this creator"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "creator_email",
          "creator_name"
        ],
        "description": "WWPCreator entity"
      },
      "Report": {
        "type": "object",
        "properties": {
          "content_type": {
            "type": "string",
            "enum": [
              "post",
              "comment",
              "user",
              "message",
              "group_post"
            ],
            "description": "Type of content being reported"
          },
          "content_id": {
            "type": "string",
            "description": "ID of the reported content"
          },
          "reported_user_email": {
            "type": "string",
            "description": "Email of user being reported"
          },
          "reported_by_email": {
            "type": "string",
            "description": "Email of user submitting report"
          },
          "reason": {
            "type": "string",
            "enum": [
              "spam",
              "harassment",
              "inappropriate_content",
              "hate_speech",
              "violence",
              "misinformation",
              "other"
            ],
            "description": "Reason for report"
          },
          "description": {
            "type": "string",
            "description": "Additional details about the report"
          },
          "status": {
            "type": "string",
            "enum": [
              "pending",
              "reviewing",
              "resolved",
              "dismissed"
            ],
            "description": "Report status",
            "default": "pending"
          },
          "admin_notes": {
            "type": "string",
            "description": "Admin notes on the report"
          },
          "action_taken": {
            "type": "string",
            "description": "Action taken by admin"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "content_type",
          "reported_by_email",
          "reason"
        ],
        "description": "Report entity"
      },
      "MarketplaceSettings": {
        "type": "object",
        "properties": {
          "payment_link": {
            "type": "string",
            "description": "Payment link for marketplace subscription"
          },
          "subscription_price": {
            "type": "number",
            "description": "Monthly subscription price",
            "default": 10.99
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [],
        "description": "MarketplaceSettings entity"
      },
      "WWPPost": {
        "type": "object",
        "properties": {
          "creator_email": {
            "type": "string",
            "description": "Creator who published this"
          },
          "creator_name": {
            "type": "string",
            "description": "Creator publishing name (denormalized)"
          },
          "caption": {
            "type": "string",
            "description": "Caption shown with the post"
          },
          "media_uri": {
            "type": "string",
            "description": "Private storage URI of the image or video"
          },
          "media_type": {
            "type": "string",
            "enum": [
              "image",
              "video",
              "audio"
            ],
            "description": "Type of media"
          },
          "is_free_preview": {
            "type": "boolean",
            "description": "Visible to everyone, even without a subscription",
            "default": false
          },
          "monetization_tier": {
            "type": "string",
            "enum": [
              "free",
              "vip",
              "ppv"
            ],
            "description": "How fans unlock this drop",
            "default": "ppv"
          },
          "price": {
            "type": "number",
            "description": "Direct Cash App pay-per-view unlock price in dollars",
            "default": 0
          },
          "blur_percent": {
            "type": "number",
            "description": "Frosted glass blur intensity shown to locked fans",
            "default": 72
          },
          "watermark_enabled": {
            "type": "boolean",
            "description": "Stamp the viewer's handle on the media to deter leaks",
            "default": true
          },
          "asset_category": {
            "type": "string",
            "enum": [
              "Video Reel",
              "Photo Set",
              "Audio / BTS"
            ],
            "description": "Content Vault grouping",
            "default": "Video Reel"
          },
          "unlock_count": {
            "type": "number",
            "description": "How many fans have unlocked this drop",
            "default": 0
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "creator_email",
          "creator_name",
          "media_uri"
        ],
        "description": "WWPPost entity"
      },
      "RevenuePool": {
        "type": "object",
        "properties": {
          "total_collected": {
            "type": "number",
            "description": "Total USD collected from listeners",
            "default": 0
          },
          "total_paid_out": {
            "type": "number",
            "description": "Total USD paid to artists",
            "default": 0
          },
          "available_balance": {
            "type": "number",
            "description": "Available USD for payouts",
            "default": 0
          },
          "stream_revenue": {
            "type": "number",
            "description": "Revenue from pay-per-stream",
            "default": 0
          },
          "subscription_revenue": {
            "type": "number",
            "description": "Revenue from listener subscriptions",
            "default": 0
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [],
        "description": "RevenuePool entity"
      },
      "JobApplication": {
        "type": "object",
        "properties": {
          "job_id": {
            "type": "string",
            "description": "ID of the job applied to"
          },
          "job_title": {
            "type": "string",
            "description": "Title of the job (denormalized)"
          },
          "full_legal_name": {
            "type": "string",
            "description": "Applicant full legal name"
          },
          "applicant_email": {
            "type": "string",
            "description": "Applicant email"
          },
          "applicant_phone": {
            "type": "string",
            "description": "Applicant phone number"
          },
          "current_address": {
            "type": "string",
            "description": "Current street address"
          },
          "city_state_zip": {
            "type": "string",
            "description": "City, State, Zip"
          },
          "drivers_license_number": {
            "type": "string",
            "description": "Driver's license number"
          },
          "license_state": {
            "type": "string",
            "description": "State of license issuance"
          },
          "license_expiration": {
            "type": "string",
            "description": "License expiration date",
            "format": "date"
          },
          "taxpayer_id": {
            "type": "string",
            "description": "SSN or ITIN"
          },
          "vehicle_year": {
            "type": "string",
            "description": "Vehicle year"
          },
          "vehicle_make": {
            "type": "string",
            "description": "Vehicle make"
          },
          "vehicle_model": {
            "type": "string",
            "description": "Vehicle model"
          },
          "vehicle_type": {
            "type": "string",
            "enum": [
              "sedan",
              "truck",
              "cargo_van",
              "suv",
              "other"
            ],
            "description": "Vehicle type"
          },
          "vehicle_type_other": {
            "type": "string",
            "description": "Other vehicle type description"
          },
          "has_auto_insurance": {
            "type": "boolean",
            "description": "Whether applicant has active auto insurance"
          },
          "insurance_provider": {
            "type": "string",
            "description": "Insurance provider name"
          },
          "policy_number": {
            "type": "string",
            "description": "Insurance policy number"
          },
          "insurance_expiration": {
            "type": "string",
            "description": "Insurance policy expiration date",
            "format": "date"
          },
          "available_6am": {
            "type": "boolean",
            "description": "Willing to report at 6:00 AM every morning"
          },
          "preferred_payment": {
            "type": "string",
            "enum": [
              "direct_deposit",
              "zelle",
              "cash_app",
              "cash"
            ],
            "description": "Preferred payment method"
          },
          "zelle_info": {
            "type": "string",
            "description": "Zelle phone/email linked to account"
          },
          "cashapp_cashtag": {
            "type": "string",
            "description": "Cash App $Cashtag"
          },
          "applicant_signature": {
            "type": "string",
            "description": "Typed signature of applicant"
          },
          "signature_date": {
            "type": "string",
            "description": "Date of signature",
            "format": "date"
          },
          "printed_name": {
            "type": "string",
            "description": "Printed name on signature"
          },
          "resume_url": {
            "type": "string",
            "description": "Optional resume file URL"
          },
          "status": {
            "type": "string",
            "enum": [
              "pending",
              "reviewing",
              "accepted",
              "rejected"
            ],
            "description": "Application status",
            "default": "pending"
          },
          "admin_notes": {
            "type": "string",
            "description": "Admin notes on the application"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "job_id",
          "job_title",
          "full_legal_name",
          "applicant_email",
          "applicant_phone"
        ],
        "description": "JobApplication entity"
      },
      "WWPProfile": {
        "type": "object",
        "properties": {
          "creator_email": {
            "type": "string",
            "description": "Email of the creator this page belongs to"
          },
          "display_name": {
            "type": "string",
            "description": "Publishing name shown to fans"
          },
          "bio": {
            "type": "string",
            "description": "Short description of what fans get by subscribing"
          },
          "subscription_price": {
            "type": "number",
            "description": "Monthly subscription price in dollars"
          },
          "payment_link": {
            "type": "string",
            "description": "Stripe or Cash App link fans pay through"
          },
          "payment_type": {
            "type": "string",
            "enum": [
              "stripe",
              "cashapp",
              "other"
            ],
            "description": "Payment provider type",
            "default": "stripe"
          },
          "cashtag": {
            "type": "string",
            "description": "Cash App $cashtag fans pay directly (0% platform fee)"
          },
          "cover_image_url": {
            "type": "string",
            "description": "Cover image for the creator page"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "creator_email"
        ],
        "description": "WWPProfile entity"
      },
      "Post": {
        "type": "object",
        "properties": {
          "content": {
            "type": "string",
            "description": "Post content"
          },
          "media_url": {
            "type": "string",
            "description": "Image or video URL"
          },
          "media_type": {
            "type": "string",
            "enum": [
              "image",
              "video"
            ],
            "description": "Type of media"
          },
          "author_name": {
            "type": "string"
          },
          "author_email": {
            "type": "string"
          },
          "social_links": {
            "type": "object",
            "properties": {
              "instagram": {
                "type": "string"
              },
              "youtube": {
                "type": "string"
              },
              "tiktok": {
                "type": "string"
              },
              "x": {
                "type": "string"
              },
              "soundcloud": {
                "type": "string"
              },
              "spotify": {
                "type": "string"
              },
              "apple_music": {
                "type": "string"
              },
              "website": {
                "type": "string"
              }
            },
            "description": "Snapshot of the author's social profiles shown as badges on this post"
          },
          "hashtags": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "description": "Hashtags for discovery",
            "default": []
          },
          "likes": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "default": []
          },
          "comments": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "author": {
                  "type": "string"
                },
                "author_email": {
                  "type": "string"
                },
                "content": {
                  "type": "string"
                },
                "created_at": {
                  "type": "string"
                }
              }
            },
            "default": []
          },
          "post_number": {
            "type": "number",
            "description": "Sequential post number for unique share URLs"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "content",
          "author_email"
        ],
        "description": "Post entity"
      },
      "VaultShare": {
        "type": "object",
        "properties": {
          "file_id": {
            "type": "string",
            "description": "ID of the shared VaultFile"
          },
          "file_name": {
            "type": "string",
            "description": "Shared file name (denormalized so the viewer can list it)"
          },
          "file_type": {
            "type": "string",
            "enum": [
              "image",
              "video",
              "audio",
              "other"
            ],
            "description": "Category of the shared file"
          },
          "file_uri": {
            "type": "string",
            "description": "Private storage URI, denormalized so the invited viewer can be given a signed link"
          },
          "file_size": {
            "type": "number",
            "description": "File size in bytes",
            "default": 0
          },
          "owner_email": {
            "type": "string",
            "description": "Owner of the vault item who shared it"
          },
          "owner_name": {
            "type": "string",
            "description": "Display name of the owner"
          },
          "viewer_email": {
            "type": "string",
            "description": "Invited person who may view this item"
          },
          "viewer_name": {
            "type": "string",
            "description": "Display name of the invited person"
          },
          "revoked": {
            "type": "boolean",
            "description": "Whether the owner has revoked this person's access",
            "default": false
          },
          "first_viewed_at": {
            "type": "string",
            "description": "When the invited person first opened this item",
            "format": "date-time"
          },
          "last_viewed_at": {
            "type": "string",
            "description": "When the invited person last opened this item",
            "format": "date-time"
          },
          "view_count": {
            "type": "number",
            "description": "How many times the invited person has opened this item",
            "default": 0
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "file_id",
          "owner_email",
          "viewer_email"
        ],
        "description": "VaultShare entity"
      },
      "ArtistProfile": {
        "type": "object",
        "properties": {
          "email": {
            "type": "string",
            "description": "Account email of the artist this page belongs to"
          },
          "artist_name": {
            "type": "string",
            "description": "Professional artist name shown on the artist page"
          },
          "link_slug": {
            "type": "string",
            "description": "The artist's tidy music link, for example jaqariz in /music/jaqariz"
          },
          "bio": {
            "type": "string",
            "description": "Artist biography shown on the artist page"
          },
          "profile_picture_url": {
            "type": "string",
            "description": "Artist photo shown on the artist page"
          },
          "banner_url": {
            "type": "string",
            "description": "Wide cover image across the top of the artist page"
          },
          "location": {
            "type": "string",
            "description": "Where the artist is based"
          },
          "booking_email": {
            "type": "string",
            "description": "Email fans and promoters use to book the artist"
          },
          "instagram": {
            "type": "string",
            "description": "Instagram handle or link"
          },
          "website": {
            "type": "string",
            "description": "Artist website link"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "email"
        ],
        "description": "ArtistProfile entity"
      },
      "HolyAIConversation": {
        "type": "object",
        "properties": {
          "user_email": {
            "type": "string",
            "description": "User who asked the question"
          },
          "question": {
            "type": "string",
            "description": "The question asked"
          },
          "answer": {
            "type": "string",
            "description": "Biblical answer provided"
          },
          "mode": {
            "type": "string",
            "enum": [
              "holy_ai",
              "gemini_god_ai"
            ],
            "description": "Which AI mode produced the answer",
            "default": "holy_ai"
          },
          "is_favorite": {
            "type": "boolean",
            "description": "Whether user favorited this answer",
            "default": false
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "user_email",
          "question",
          "answer"
        ],
        "description": "HolyAIConversation entity"
      },
      "WWPSubscription": {
        "type": "object",
        "properties": {
          "creator_email": {
            "type": "string",
            "description": "Creator being subscribed to"
          },
          "creator_name": {
            "type": "string",
            "description": "Creator publishing name (denormalized)"
          },
          "subscriber_email": {
            "type": "string",
            "description": "Fan who subscribed"
          },
          "subscriber_name": {
            "type": "string",
            "description": "Fan display name"
          },
          "amount": {
            "type": "number",
            "description": "Monthly amount paid in dollars"
          },
          "payment_type": {
            "type": "string",
            "enum": [
              "stripe",
              "cashapp",
              "other"
            ],
            "description": "Payment provider type",
            "default": "stripe"
          },
          "status": {
            "type": "string",
            "enum": [
              "active",
              "expired",
              "cancelled"
            ],
            "description": "Subscription state",
            "default": "active"
          },
          "started_date": {
            "type": "string",
            "description": "When the subscription began",
            "format": "date-time"
          },
          "expires_date": {
            "type": "string",
            "description": "When the current paid month ends",
            "format": "date-time"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "creator_email",
          "subscriber_email",
          "amount"
        ],
        "description": "WWPSubscription entity"
      },
      "Event": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "description": "Event title"
          },
          "description": {
            "type": "string",
            "description": "Event description"
          },
          "event_date": {
            "type": "string",
            "description": "Event date",
            "format": "date"
          },
          "event_time": {
            "type": "string",
            "description": "Event time"
          },
          "location": {
            "type": "string",
            "description": "Event location"
          },
          "image_url": {
            "type": "string",
            "description": "Event cover image"
          },
          "host_email": {
            "type": "string",
            "description": "Event host email"
          },
          "host_name": {
            "type": "string",
            "description": "Event host name"
          },
          "attendees": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "description": "List of attendee emails",
            "default": []
          },
          "category": {
            "type": "string",
            "enum": [
              "community",
              "worship",
              "social",
              "study",
              "fundraiser",
              "other"
            ],
            "default": "community"
          },
          "max_attendees": {
            "type": "number",
            "description": "Maximum number of attendees (optional)"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "title",
          "event_date",
          "event_time",
          "host_email"
        ],
        "description": "Event entity"
      },
      "Withdrawal": {
        "type": "object",
        "properties": {
          "artist_email": {
            "type": "string",
            "description": "Artist email"
          },
          "amount": {
            "type": "number",
            "description": "Withdrawal amount in dollars"
          },
          "status": {
            "type": "string",
            "enum": [
              "pending",
              "processing",
              "completed",
              "failed"
            ],
            "description": "Withdrawal status",
            "default": "pending"
          },
          "stripe_payout_id": {
            "type": "string",
            "description": "Stripe payout ID"
          },
          "error_message": {
            "type": "string",
            "description": "Error message if failed"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "artist_email",
          "amount"
        ],
        "description": "Withdrawal entity"
      },
      "CarServiceAppointment": {
        "type": "object",
        "properties": {
          "customer_name": {
            "type": "string",
            "description": "Customer full name"
          },
          "customer_email": {
            "type": "string",
            "description": "Customer email"
          },
          "customer_phone": {
            "type": "string",
            "description": "Customer phone number"
          },
          "car_make": {
            "type": "string",
            "description": "Car manufacturer (e.g. Toyota)"
          },
          "car_model": {
            "type": "string",
            "description": "Car model (e.g. Camry)"
          },
          "car_year": {
            "type": "string",
            "description": "Car year (e.g. 2020)"
          },
          "car_color": {
            "type": "string",
            "description": "Car color"
          },
          "license_plate": {
            "type": "string",
            "description": "License plate number"
          },
          "mileage": {
            "type": "string",
            "description": "Current vehicle mileage"
          },
          "service_type": {
            "type": "string",
            "enum": [
              "oil_change",
              "tire_rotation",
              "brake_service",
              "engine_diagnostics",
              "transmission_service",
              "ac_repair",
              "battery_replacement",
              "full_inspection",
              "detailing",
              "custom"
            ],
            "description": "Type of service requested"
          },
          "custom_service": {
            "type": "string",
            "description": "Custom service description if service_type is custom"
          },
          "appointment_date": {
            "type": "string",
            "description": "Requested appointment date",
            "format": "date"
          },
          "appointment_time": {
            "type": "string",
            "description": "Requested appointment time slot"
          },
          "additional_notes": {
            "type": "string",
            "description": "Any additional info or concerns"
          },
          "estimated_price": {
            "type": "number",
            "description": "Estimated service cost in USD"
          },
          "payment_link": {
            "type": "string",
            "description": "Payment link for deposit or full payment"
          },
          "status": {
            "type": "string",
            "enum": [
              "pending",
              "confirmed",
              "in_progress",
              "completed",
              "cancelled"
            ],
            "description": "Appointment status",
            "default": "pending"
          },
          "admin_notes": {
            "type": "string",
            "description": "Notes from the mechanic/admin"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "customer_name",
          "customer_email",
          "customer_phone",
          "car_make",
          "car_model",
          "car_year",
          "service_type",
          "appointment_date",
          "appointment_time"
        ],
        "description": "CarServiceAppointment entity"
      },
      "MusicStream": {
        "type": "object",
        "properties": {
          "track_id": {
            "type": "string",
            "description": "Music track ID"
          },
          "listener_email": {
            "type": "string",
            "description": "Listener email"
          },
          "artist_email": {
            "type": "string",
            "description": "Artist email"
          },
          "duration_played": {
            "type": "number",
            "description": "Seconds played"
          },
          "revenue_generated": {
            "type": "number",
            "description": "Revenue per stream ($0.01 for all users)",
            "default": 0.01
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "track_id",
          "listener_email",
          "artist_email"
        ],
        "description": "MusicStream entity"
      },
      "VerificationSettings": {
        "type": "object",
        "properties": {
          "payment_link": {
            "type": "string",
            "description": "Payment link for paid verification"
          },
          "monthly_price": {
            "type": "number",
            "description": "Monthly verification price",
            "default": 7.99
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [],
        "description": "VerificationSettings entity"
      },
      "Playlist": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "description": "Playlist title"
          },
          "description": {
            "type": "string",
            "description": "Playlist description"
          },
          "cover_image_url": {
            "type": "string",
            "description": "Playlist cover image"
          },
          "curator_email": {
            "type": "string",
            "description": "Curator email (admin or guest artist)"
          },
          "curator_name": {
            "type": "string",
            "description": "Curator name"
          },
          "track_ids": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "description": "Array of track IDs in playlist",
            "default": []
          },
          "is_featured": {
            "type": "boolean",
            "description": "Whether this is a featured playlist",
            "default": false
          },
          "category": {
            "type": "string",
            "enum": [
              "staff_picks",
              "trending",
              "new_releases",
              "genre",
              "mood"
            ],
            "description": "Playlist category",
            "default": "genre"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "title",
          "curator_email"
        ],
        "description": "Playlist entity"
      },
      "ListenerPayment": {
        "type": "object",
        "properties": {
          "listener_email": {
            "type": "string",
            "description": "Listener who paid"
          },
          "amount": {
            "type": "number",
            "description": "Amount paid in USD"
          },
          "type": {
            "type": "string",
            "enum": [
              "per_stream",
              "subscription"
            ],
            "description": "Payment type"
          },
          "stripe_payment_intent": {
            "type": "string",
            "description": "Stripe payment ID"
          },
          "status": {
            "type": "string",
            "enum": [
              "pending",
              "completed",
              "failed"
            ],
            "default": "completed"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "listener_email",
          "amount",
          "type"
        ],
        "description": "ListenerPayment entity"
      },
      "NameChangeRequest": {
        "type": "object",
        "properties": {
          "user_email": {
            "type": "string",
            "description": "Email of the user requesting the name change"
          },
          "current_name": {
            "type": "string",
            "description": "Current display name"
          },
          "requested_name": {
            "type": "string",
            "description": "New requested name"
          },
          "name_type": {
            "type": "string",
            "enum": [
              "profile",
              "artist"
            ],
            "description": "Whether this is a profile name or artist name change",
            "default": "profile"
          },
          "status": {
            "type": "string",
            "enum": [
              "pending",
              "approved",
              "rejected"
            ],
            "description": "Approval status",
            "default": "pending"
          },
          "admin_notes": {
            "type": "string",
            "description": "Admin notes on the request"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "user_email",
          "current_name",
          "requested_name",
          "name_type"
        ],
        "description": "NameChangeRequest entity"
      },
      "VaultFile": {
        "type": "object",
        "properties": {
          "file_name": {
            "type": "string",
            "description": "Original file name"
          },
          "title": {
            "type": "string",
            "description": "Display title for the file, auto-filled from the file name and editable on upload"
          },
          "file_type": {
            "type": "string",
            "enum": [
              "image",
              "video",
              "audio",
              "other"
            ],
            "description": "Category of the stored file"
          },
          "mime_type": {
            "type": "string",
            "description": "MIME type of the file"
          },
          "file_uri": {
            "type": "string",
            "description": "Private storage URI of the uploaded file"
          },
          "thumbnail_uri": {
            "type": "string",
            "description": "Private storage URI of the preview frame captured for a video"
          },
          "file_size": {
            "type": "number",
            "description": "File size in bytes",
            "default": 0
          },
          "tags": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "description": "Labels the owner applied while uploading",
            "default": []
          },
          "owner_email": {
            "type": "string",
            "description": "Email of the vault owner this file belongs to"
          },
          "owner_name": {
            "type": "string",
            "description": "Display name of the vault owner"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "file_name",
          "file_type",
          "file_uri",
          "file_size"
        ],
        "description": "VaultFile entity"
      },
      "GroupMessage": {
        "type": "object",
        "properties": {
          "group_id": {
            "type": "string",
            "description": "Group ID"
          },
          "sender_email": {
            "type": "string"
          },
          "sender_name": {
            "type": "string"
          },
          "content": {
            "type": "string"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "group_id",
          "sender_email",
          "content"
        ],
        "description": "GroupMessage entity"
      },
      "CoachingSession": {
        "type": "object",
        "properties": {
          "client_email": {
            "type": "string"
          },
          "client_name": {
            "type": "string"
          },
          "coach_email": {
            "type": "string"
          },
          "scheduled_date": {
            "type": "string",
            "format": "date"
          },
          "scheduled_time": {
            "type": "string"
          },
          "session_type": {
            "type": "string",
            "enum": [
              "personal_coaching",
              "bible_study",
              "prayer_session",
              "counseling"
            ],
            "default": "personal_coaching"
          },
          "notes": {
            "type": "string"
          },
          "status": {
            "type": "string",
            "enum": [
              "pending",
              "confirmed",
              "completed",
              "cancelled"
            ],
            "default": "pending"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "client_email",
          "scheduled_date",
          "session_type"
        ],
        "description": "CoachingSession entity"
      },
      "Group": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "description": "Group name"
          },
          "description": {
            "type": "string",
            "description": "Group description"
          },
          "cover_image_url": {
            "type": "string",
            "description": "Group cover image"
          },
          "category": {
            "type": "string",
            "enum": [
              "faith",
              "bible_study",
              "prayer",
              "youth",
              "community",
              "ministry",
              "other"
            ],
            "description": "Group category",
            "default": "community"
          },
          "privacy": {
            "type": "string",
            "enum": [
              "public",
              "private"
            ],
            "description": "Group privacy setting",
            "default": "public"
          },
          "admin_email": {
            "type": "string",
            "description": "Group admin email"
          },
          "admin_name": {
            "type": "string",
            "description": "Group admin name"
          },
          "members": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "description": "List of member emails",
            "default": []
          },
          "pending_requests": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "description": "List of pending member request emails",
            "default": []
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "name",
          "admin_email"
        ],
        "description": "Group entity"
      },
      "JobPosting": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "description": "Job title"
          },
          "description": {
            "type": "string",
            "description": "Job description"
          },
          "location": {
            "type": "string",
            "description": "Job location"
          },
          "job_type": {
            "type": "string",
            "enum": [
              "full_time",
              "part_time",
              "contract",
              "internship",
              "remote"
            ],
            "description": "Employment type",
            "default": "full_time"
          },
          "requirements": {
            "type": "string",
            "description": "Required qualifications"
          },
          "application_pdf_url": {
            "type": "string",
            "description": "Optional reference PDF of the application form"
          },
          "is_active": {
            "type": "boolean",
            "description": "Whether this job is open for applications",
            "default": true
          },
          "created_by_email": {
            "type": "string",
            "description": "Admin who created the job"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "title",
          "description"
        ],
        "description": "JobPosting entity"
      },
      "FollowRequest": {
        "type": "object",
        "properties": {
          "from_email": {
            "type": "string",
            "description": "Email of user requesting to follow"
          },
          "from_name": {
            "type": "string",
            "description": "Name of user requesting to follow"
          },
          "to_email": {
            "type": "string",
            "description": "Email of user to follow"
          },
          "status": {
            "type": "string",
            "enum": [
              "pending",
              "accepted",
              "rejected"
            ],
            "description": "Request status",
            "default": "pending"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "from_email",
          "to_email"
        ],
        "description": "FollowRequest entity"
      },
      "LiveSignal": {
        "type": "object",
        "properties": {
          "pair_code": {
            "type": "string",
            "description": "Short code the studio and the phone share while pairing"
          },
          "owner_email": {
            "type": "string",
            "description": "Host whose studio and phone are pairing"
          },
          "from_role": {
            "type": "string",
            "enum": [
              "studio",
              "phone"
            ],
            "description": "Which side sent this message"
          },
          "kind": {
            "type": "string",
            "enum": [
              "offer",
              "answer"
            ],
            "description": "Connection message type"
          },
          "payload": {
            "type": "object",
            "description": "Connection details exchanged between the studio and the phone"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "pair_code",
          "owner_email",
          "from_role",
          "kind"
        ],
        "description": "LiveSignal entity"
      },
      "LiveSession": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "description": "Title shown at the top of the live"
          },
          "description": {
            "type": "string",
            "description": "Short description shown under the video"
          },
          "stream_url": {
            "type": "string",
            "description": "Embeddable video or stream URL shown to everyone (YouTube, Twitch, or a direct video file)"
          },
          "host_email": {
            "type": "string",
            "description": "Admin hosting this live"
          },
          "host_name": {
            "type": "string",
            "description": "Host name shown to viewers"
          },
          "is_live": {
            "type": "boolean",
            "description": "Whether this session is currently live",
            "default": false
          },
          "is_off_air": {
            "type": "boolean",
            "description": "Off air: viewers see a holding screen while the live keeps running",
            "default": false
          },
          "force_join": {
            "type": "boolean",
            "default": false
          },
          "session_type": {
            "type": "string",
            "enum": [
              "bible_study",
              "coaching",
              "prayer",
              "general"
            ],
            "default": "general"
          },
          "entry_price": {
            "type": "number",
            "description": "One-time Cash App price to enter this live (0 = free for everyone)",
            "default": 0
          },
          "cashtag": {
            "type": "string",
            "description": "Cash App $cashtag viewers pay for entry"
          },
          "instagram_url": {
            "type": "string",
            "description": "Where else viewers can watch, for example the Instagram live"
          },
          "logo_url": {
            "type": "string",
            "description": "Brand mark shown over the live video for everyone"
          },
          "logo_position": {
            "type": "string",
            "enum": [
              "top_left",
              "top_right",
              "bottom_left",
              "bottom_right",
              "center"
            ],
            "description": "Corner the brand mark sits in on the video",
            "default": "top_right"
          },
          "logo_enabled": {
            "type": "boolean",
            "description": "Whether the brand mark is visible to viewers",
            "default": true
          },
          "angles": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "label": {
                  "type": "string"
                },
                "source_url": {
                  "type": "string"
                }
              }
            },
            "description": "Camera angles / feeds the host switches between during the live",
            "default": []
          },
          "active_angle": {
            "type": "number",
            "description": "Index of the angle viewers are watching right now",
            "default": 0
          },
          "started_at": {
            "type": "string",
            "description": "When the host went live",
            "format": "date-time"
          },
          "chat_messages": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "author": {
                  "type": "string"
                },
                "content": {
                  "type": "string"
                },
                "timestamp": {
                  "type": "string"
                }
              }
            },
            "description": "Live chat messages shown in the overlay",
            "default": []
          },
          "attendees": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "default": []
          },
          "now_playing": {
            "type": "object",
            "properties": {
              "track_id": {
                "type": "string"
              },
              "title": {
                "type": "string"
              },
              "artist_name": {
                "type": "string"
              },
              "cover_image_url": {
                "type": "string"
              },
              "audio_url": {
                "type": "string"
              },
              "is_playing": {
                "type": "boolean"
              },
              "offset": {
                "type": "number"
              },
              "started_at": {
                "type": "string"
              },
              "updated_at": {
                "type": "string"
              }
            },
            "description": "The track the host is playing for everyone on the live right now"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "title",
          "host_email"
        ],
        "description": "LiveSession entity"
      },
      "GroupPost": {
        "type": "object",
        "properties": {
          "group_id": {
            "type": "string",
            "description": "Group ID this post belongs to"
          },
          "content": {
            "type": "string",
            "description": "Post content"
          },
          "media_url": {
            "type": "string",
            "description": "Image or video URL"
          },
          "media_type": {
            "type": "string",
            "enum": [
              "image",
              "video"
            ],
            "description": "Type of media"
          },
          "author_name": {
            "type": "string"
          },
          "author_email": {
            "type": "string"
          },
          "likes": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "default": []
          },
          "comments": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "author": {
                  "type": "string"
                },
                "author_email": {
                  "type": "string"
                },
                "content": {
                  "type": "string"
                },
                "created_at": {
                  "type": "string"
                }
              }
            },
            "default": []
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "group_id",
          "content",
          "author_email"
        ],
        "description": "GroupPost entity"
      },
      "MusicSettings": {
        "type": "object",
        "properties": {
          "distributor_monthly_link": {
            "type": "string",
            "description": "Payment link for $9.99/month distributor plan"
          },
          "distributor_yearly_link": {
            "type": "string",
            "description": "Payment link for $99/year distributor plan"
          },
          "listener_pass_link": {
            "type": "string",
            "description": "Payment link for $10/month listener pass"
          },
          "distributor_monthly_price": {
            "type": "number",
            "default": 9.99
          },
          "distributor_yearly_price": {
            "type": "number",
            "default": 99
          },
          "listener_pass_price": {
            "type": "number",
            "default": 10
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [],
        "description": "MusicSettings entity"
      },
      "VaultSettings": {
        "type": "object",
        "properties": {
          "tier_5gb_link": {
            "type": "string",
            "description": "Payment link for the 5 GB vault plan"
          },
          "tier_5gb_price": {
            "type": "number",
            "default": 2.5
          },
          "tier_250gb_link": {
            "type": "string",
            "description": "Payment link for the 250 GB vault plan"
          },
          "tier_250gb_price": {
            "type": "number",
            "default": 9.99
          },
          "tier_1tb_link": {
            "type": "string",
            "description": "Payment link for the 1 TB vault plan"
          },
          "tier_1tb_price": {
            "type": "number",
            "default": 15
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [],
        "description": "VaultSettings entity"
      },
      "MasteringOrder": {
        "type": "object",
        "properties": {
          "customer_email": {
            "type": "string",
            "description": "Customer who ordered the master"
          },
          "customer_name": {
            "type": "string",
            "description": "Customer display name"
          },
          "tier": {
            "type": "string",
            "enum": [
              "ai",
              "premium"
            ],
            "description": "Automated AI mastering or premium manual mixing & mastering",
            "default": "ai"
          },
          "amount": {
            "type": "number",
            "description": "Price charged in USD (set by the server)"
          },
          "status": {
            "type": "string",
            "enum": [
              "awaiting_payment",
              "paid",
              "in_progress",
              "delivered",
              "cancelled"
            ],
            "description": "Order lifecycle",
            "default": "awaiting_payment"
          },
          "file_name": {
            "type": "string",
            "description": "Name of the uploaded raw mix"
          },
          "file_uri": {
            "type": "string",
            "description": "Private storage URI of the uploaded raw mix"
          },
          "file_size": {
            "type": "number",
            "description": "Uploaded file size in bytes",
            "default": 0
          },
          "notes": {
            "type": "string",
            "description": "Customer instructions for the engineer"
          },
          "checkout_session_id": {
            "type": "string",
            "description": "Stripe checkout session for this order"
          },
          "paid_at": {
            "type": "string",
            "description": "When payment was confirmed",
            "format": "date-time"
          },
          "mastered_file_name": {
            "type": "string",
            "description": "Name of the finished master"
          },
          "mastered_file_uri": {
            "type": "string",
            "description": "Private storage URI of the finished master"
          },
          "delivered_at": {
            "type": "string",
            "description": "When the master was delivered",
            "format": "date-time"
          },
          "delivered_by": {
            "type": "string",
            "description": "Who delivered the master (automated engine or engineer email)"
          },
          "admin_notes": {
            "type": "string",
            "description": "Engineer notes for this order"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "customer_email",
          "tier",
          "file_name",
          "file_uri"
        ],
        "description": "MasteringOrder entity"
      },
      "Appointment": {
        "type": "object",
        "properties": {
          "client_name": {
            "type": "string",
            "description": "Client full name"
          },
          "client_email": {
            "type": "string",
            "description": "Client email used for the sign & pay link"
          },
          "client_phone": {
            "type": "string",
            "description": "Client phone number"
          },
          "service_address": {
            "type": "string",
            "description": "Address where the work happens"
          },
          "service_id": {
            "type": "string",
            "description": "ID of the booked Service"
          },
          "service_name": {
            "type": "string",
            "description": "Name of the booked service (denormalized)"
          },
          "quoted_price": {
            "type": "number",
            "description": "Agreed total in dollars; the admin can adjust it before sending the payment request"
          },
          "price_note": {
            "type": "string",
            "description": "Optional note explaining a price adjustment"
          },
          "preferred_date": {
            "type": "string",
            "description": "Requested service date",
            "format": "date"
          },
          "preferred_time": {
            "type": "string",
            "description": "Requested start time"
          },
          "job_details": {
            "type": "string",
            "description": "What the client needs done"
          },
          "status": {
            "type": "string",
            "enum": [
              "Pending",
              "Accepted",
              "Payment Sent",
              "Signed & Accepted",
              "Paid",
              "Completed",
              "Declined"
            ],
            "description": "Where the appointment stands",
            "default": "Pending"
          },
          "cashapp_tag": {
            "type": "string",
            "description": "Cash App cashtag the client pays",
            "default": "$JAQARIZ"
          },
          "payment_link": {
            "type": "string",
            "description": "Direct Cash App link with the agreed amount pre-filled"
          },
          "sign_pay_link": {
            "type": "string",
            "description": "Link to the client's sign & pay agreement page"
          },
          "client_signature": {
            "type": "string",
            "description": "Typed legal name the client signed with"
          },
          "signed_at": {
            "type": "string",
            "description": "When the client signed the agreement",
            "format": "date-time"
          },
          "admin_notes": {
            "type": "string",
            "description": "Internal notes for the crew"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "client_name",
          "client_phone",
          "service_name",
          "quoted_price",
          "preferred_date"
        ],
        "description": "Appointment entity"
      },
      "Service": {
        "type": "object",
        "properties": {
          "service_name": {
            "type": "string",
            "description": "Name of the service shown on the booking page"
          },
          "category": {
            "type": "string",
            "enum": [
              "Junk Removal",
              "Furniture Moving",
              "Plumbing",
              "Home Improvement",
              "Legal",
              "Credit",
              "Other"
            ],
            "description": "Service category"
          },
          "description": {
            "type": "string",
            "description": "What the service includes"
          },
          "base_price": {
            "type": "number",
            "description": "Menu price in dollars"
          },
          "price_unit": {
            "type": "string",
            "enum": [
              "Flat Rate",
              "Starting At",
              "Per Hour"
            ],
            "description": "How the price is quoted",
            "default": "Flat Rate"
          },
          "is_active": {
            "type": "boolean",
            "description": "Whether clients can book this service",
            "default": true
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "service_name",
          "category",
          "base_price"
        ],
        "description": "Service entity"
      },
      "LiveComment": {
        "type": "object",
        "properties": {
          "session_id": {
            "type": "string",
            "description": "The LiveSession this comment belongs to"
          },
          "guest_name": {
            "type": "string",
            "description": "Name the person checking in with"
          },
          "location": {
            "type": "string",
            "description": "City or location the person is watching from"
          },
          "message": {
            "type": "string",
            "description": "The comment or check-in message"
          },
          "created_at": {
            "type": "string",
            "description": "When the comment was posted",
            "format": "date-time"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "session_id",
          "guest_name",
          "message"
        ],
        "description": "LiveComment entity"
      },
      "TrackComment": {
        "type": "object",
        "properties": {
          "track_id": {
            "type": "string",
            "description": "ID of the MusicTrack this comment belongs to"
          },
          "track_title": {
            "type": "string",
            "description": "Track title (denormalized so the comment reads on its own)"
          },
          "artist_email": {
            "type": "string",
            "description": "Email of the artist who published the track"
          },
          "author_email": {
            "type": "string",
            "description": "Email of the listener who wrote the comment"
          },
          "author_name": {
            "type": "string",
            "description": "Display name of the listener"
          },
          "author_picture_url": {
            "type": "string",
            "description": "Profile picture of the listener"
          },
          "content": {
            "type": "string",
            "description": "The comment text"
          },
          "created_at": {
            "type": "string",
            "description": "When the comment was posted",
            "format": "date-time"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "track_id",
          "author_email",
          "content"
        ],
        "description": "TrackComment entity"
      },
      "TrackLike": {
        "type": "object",
        "properties": {
          "track_id": {
            "type": "string",
            "description": "ID of the MusicTrack that was liked"
          },
          "track_title": {
            "type": "string",
            "description": "Track title (denormalized)"
          },
          "artist_email": {
            "type": "string",
            "description": "Email of the artist who published the track"
          },
          "user_email": {
            "type": "string",
            "description": "Email of the listener who liked the track"
          },
          "user_name": {
            "type": "string",
            "description": "Display name of the listener"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "track_id",
          "user_email"
        ],
        "description": "TrackLike entity"
      },
      "WWPUnlock": {
        "type": "object",
        "properties": {
          "post_id": {
            "type": "string",
            "description": "The WWPPost this unlock is for"
          },
          "post_caption": {
            "type": "string",
            "description": "Caption of the drop (denormalized so the request reads on its own)"
          },
          "creator_email": {
            "type": "string",
            "description": "Creator who receives the Cash App payment"
          },
          "creator_name": {
            "type": "string",
            "description": "Creator publishing name"
          },
          "fan_email": {
            "type": "string",
            "description": "Fan claiming the unlock"
          },
          "fan_name": {
            "type": "string",
            "description": "Fan display name shown to the creator"
          },
          "amount": {
            "type": "number",
            "description": "Amount the fan sent in dollars"
          },
          "cashtag": {
            "type": "string",
            "description": "Cash App cashtag the fan paid"
          },
          "reference": {
            "type": "string",
            "description": "Cash App name or note the fan paid with, used to match the payment"
          },
          "status": {
            "type": "string",
            "enum": [
              "pending",
              "approved",
              "denied"
            ],
            "description": "Creator confirms the Cash App payment, which unlocks the drop for that fan",
            "default": "pending"
          },
          "requested_date": {
            "type": "string",
            "description": "When the fan claimed the payment",
            "format": "date-time"
          },
          "unlocked_date": {
            "type": "string",
            "description": "When the creator approved the unlock",
            "format": "date-time"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "post_id",
          "creator_email",
          "fan_email",
          "amount"
        ],
        "description": "WWPUnlock entity"
      },
      "LivePass": {
        "type": "object",
        "properties": {
          "session_id": {
            "type": "string",
            "description": "The LiveSession this pass unlocks"
          },
          "session_title": {
            "type": "string",
            "description": "Title of the live (denormalized so the request reads on its own)"
          },
          "host_email": {
            "type": "string",
            "description": "Host who receives the Cash App entry payment"
          },
          "fan_email": {
            "type": "string",
            "description": "Viewer claiming the paid entry"
          },
          "fan_name": {
            "type": "string",
            "description": "Viewer display name shown to the host"
          },
          "amount": {
            "type": "number",
            "description": "Amount the viewer sent in dollars"
          },
          "cashtag": {
            "type": "string",
            "description": "Cash App cashtag the viewer paid"
          },
          "reference": {
            "type": "string",
            "description": "Cash App name or note the viewer paid with, used to match the payment"
          },
          "status": {
            "type": "string",
            "enum": [
              "pending",
              "approved",
              "denied"
            ],
            "description": "Host confirms the Cash App payment, which opens the paid room for that viewer",
            "default": "pending"
          },
          "requested_date": {
            "type": "string",
            "description": "When the viewer claimed the payment",
            "format": "date-time"
          },
          "approved_date": {
            "type": "string",
            "description": "When the host approved the entry",
            "format": "date-time"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "session_id",
          "host_email",
          "fan_email",
          "amount"
        ],
        "description": "LivePass entity"
      },
      "JayStory": {
        "type": "object",
        "properties": {
          "author_email": {
            "type": "string",
            "description": "Member who posted the story"
          },
          "author_name": {
            "type": "string",
            "description": "Display name shown on the story"
          },
          "author_picture_url": {
            "type": "string",
            "description": "Profile picture shown on the story ring"
          },
          "media_url": {
            "type": "string",
            "description": "Public URL of the photo or video"
          },
          "media_type": {
            "type": "string",
            "enum": [
              "image",
              "video"
            ],
            "description": "Photo or video story",
            "default": "image"
          },
          "caption": {
            "type": "string",
            "description": "Optional caption"
          },
          "expires_at": {
            "type": "string",
            "description": "Stories disappear 24 hours after posting",
            "format": "date-time"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "author_email",
          "media_url"
        ],
        "description": "JayStory entity"
      },
      "NotificationLog": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "description": "Alert title"
          },
          "body": {
            "type": "string",
            "description": "Alert message"
          },
          "url": {
            "type": "string",
            "description": "Where the alert opens in the app"
          },
          "channel": {
            "type": "string",
            "enum": [
              "push",
              "email",
              "both"
            ],
            "description": "Which channels were used",
            "default": "push"
          },
          "audience": {
            "type": "string",
            "enum": [
              "all",
              "users",
              "admins",
              "selected"
            ],
            "description": "Who the alert targeted",
            "default": "all"
          },
          "recipient_count": {
            "type": "number",
            "default": 0
          },
          "push_sent": {
            "type": "number",
            "default": 0
          },
          "push_failed": {
            "type": "number",
            "default": 0
          },
          "email_sent": {
            "type": "number",
            "default": 0
          },
          "email_failed": {
            "type": "number",
            "default": 0
          },
          "status": {
            "type": "string",
            "enum": [
              "queued",
              "sent",
              "partial",
              "failed"
            ],
            "default": "queued"
          },
          "trigger_type": {
            "type": "string",
            "enum": [
              "manual_admin",
              "automated"
            ],
            "default": "manual_admin"
          },
          "sent_by_email": {
            "type": "string",
            "description": "Admin who sent the alert"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "title",
          "body"
        ],
        "description": "NotificationLog entity"
      },
      "PushSubscription": {
        "type": "object",
        "properties": {
          "user_email": {
            "type": "string",
            "description": "Member this device belongs to"
          },
          "user_name": {
            "type": "string",
            "description": "Display name of the member"
          },
          "endpoint": {
            "type": "string",
            "description": "Push service endpoint for this browser or phone"
          },
          "p256dh": {
            "type": "string",
            "description": "Public key of the browser push subscription"
          },
          "auth": {
            "type": "string",
            "description": "Auth secret of the browser push subscription"
          },
          "device_type": {
            "type": "string",
            "enum": [
              "ios_pwa",
              "android",
              "desktop",
              "other"
            ],
            "description": "Where this subscription lives",
            "default": "other"
          },
          "active": {
            "type": "boolean",
            "description": "Whether this device still accepts alerts",
            "default": true
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "user_email",
          "endpoint",
          "p256dh",
          "auth"
        ],
        "description": "PushSubscription entity"
      },
      "User": {
        "type": "object",
        "properties": {
          "email": {
            "type": "string",
            "description": "The email of the user"
          },
          "full_name": {
            "type": "string",
            "description": "The full name of the user"
          },
          "role": {
            "type": "string",
            "enum": [
              "admin",
              "user"
            ],
            "default": "user"
          },
          "bio": {
            "type": "string",
            "description": "User bio"
          },
          "profile_picture_url": {
            "type": "string",
            "description": "Profile picture URL"
          },
          "is_private": {
            "type": "boolean",
            "description": "Private account",
            "default": false
          },
          "is_hidden": {
            "type": "boolean",
            "description": "Hidden by an admin: filtered out of the directory, search, user lists and public profiles for everyone except admins",
            "default": false
          },
          "phone": {
            "type": "string",
            "description": "Phone number in E.164 format, for example +15551234567"
          },
          "sms_opt_in": {
            "type": "boolean",
            "description": "Whether the user wants text alerts when the host goes live",
            "default": true
          },
          "following": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "default": []
          },
          "followers": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "default": []
          },
          "verified": {
            "type": "boolean",
            "default": false
          },
          "marketplace_subscribed": {
            "type": "boolean",
            "default": false
          },
          "music_distributor_subscribed": {
            "type": "boolean",
            "default": false
          },
          "music_listener_pass": {
            "type": "boolean",
            "default": false
          },
          "music_trial_started_at": {
            "type": "string",
            "description": "When the user's free 30-day music trial started",
            "format": "date-time"
          },
          "music_listener_paid_until": {
            "type": "string",
            "description": "Date until which the listener pass is paid/active",
            "format": "date-time"
          },
          "music_distributor_paid_until": {
            "type": "string",
            "description": "Date until which the distributor plan is paid/active",
            "format": "date-time"
          },
          "holy_ai_access": {
            "type": "boolean",
            "description": "Admin-granted access to Holy AI",
            "default": false
          },
          "admin_notified": {
            "type": "boolean",
            "description": "Whether admin was notified of this user joining",
            "default": false
          },
          "youtube_channel_url": {
            "type": "string",
            "description": "YouTube channel URL"
          },
          "vault_subscribed": {
            "type": "boolean",
            "description": "Whether the user has an active Vault storage subscription",
            "default": false
          },
          "vault_tier": {
            "type": "string",
            "enum": [
              "5gb",
              "250gb",
              "1tb"
            ],
            "description": "Active Vault storage tier"
          },
          "vault_passcode": {
            "type": "string",
            "description": "Hashed passcode that gates access to the user's Vault"
          },
          "display_name": {
            "type": "string",
            "description": "Admin-approved display name shown across the app (overrides the read-only full_name)"
          },
          "social_links": {
            "type": "object",
            "properties": {
              "instagram": {
                "type": "string"
              },
              "youtube": {
                "type": "string"
              },
              "tiktok": {
                "type": "string"
              },
              "x": {
                "type": "string"
              },
              "soundcloud": {
                "type": "string"
              },
              "spotify": {
                "type": "string"
              },
              "apple_music": {
                "type": "string"
              },
              "website": {
                "type": "string"
              }
            },
            "description": "Social profiles the user shares on every post they create"
          },
          "id": {
            "type": "string",
            "description": "Unique record identifier"
          },
          "created_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record creation timestamp"
          },
          "updated_date": {
            "type": "string",
            "format": "date-time",
            "description": "Record last update timestamp"
          },
          "created_by_id": {
            "type": "string",
            "description": "ID of the user who created the record"
          }
        },
        "required": [
          "full_name",
          "email",
          "bio",
          "profile_picture_url",
          "phone"
        ],
        "description": "User entity"
      }
    }
  },
  "tags": [
    {
      "name": "📚 Entities — Ebook",
      "description": "📖 Manage digital Ebooks, pricing, categories, cover art, and purchase records."
    },
    {
      "name": "🔔 Entities — AdminNotification",
      "description": "🚨 Create, list, and manage system-wide Admin Notification alerts."
    },
    {
      "name": "🎵 Entities — MusicTrack",
      "description": "🎶 Full catalog management for Music Tracks, audio assets, and metadata."
    },
    {
      "name": "🏆 Entities — MrMafiaTribute",
      "description": "🌟 Manage MrMafiaTribute entries, dedications, and tribute media."
    },
    {
      "name": "💬 Entities — Message",
      "description": "✉️ Direct user-to-user messaging records and conversation history."
    },
    {
      "name": "✅ Entities — VerificationRequest",
      "description": "🪪 Manage incoming account verification requests and review statuses."
    },
    {
      "name": "📝 Entities — WWPApplication",
      "description": "👑 Creator onboarding applications for the WWP program."
    },
    {
      "name": "🛍️ Entities — MarketplaceItem",
      "description": "🛒 Manage Marketplace product listings, pricing, and inventory."
    },
    {
      "name": "✨ Entities — HolyAISubscription",
      "description": "🌟 Manage active Holy AI user subscriptions and plan tiers."
    },
    {
      "name": "👑 Entities — WWPCreator",
      "description": "🔥 Manage approved WWP Creator accounts and creator records."
    },
    {
      "name": "🚩 Entities — Report",
      "description": "🛡️ Moderation reports and safety review records."
    },
    {
      "name": "⚙️ Entities — MarketplaceSettings",
      "description": "🏪 Configure Marketplace storefront rules, fees, and preferences."
    },
    {
      "name": "📸 Entities — WWPPost",
      "description": "✨ Publish and manage exclusive WWP Creator posts and media."
    },
    {
      "name": "💰 Entities — RevenuePool",
      "description": "📊 Manage creator & listener Revenue Pool allocations and balances."
    },
    {
      "name": "📄 Entities — JobApplication",
      "description": "💼 Track candidate submissions and statuses for Job Applications."
    },
    {
      "name": "🌟 Entities — WWPProfile",
      "description": "👤 Manage public WWP Creator profiles and bio details."
    },
    {
      "name": "📰 Entities — Post",
      "description": "🔥 Manage community feed Posts, captions, and media."
    },
    {
      "name": "🔗 Entities — VaultShare",
      "description": "🔐 Manage secure Vault file sharing links and access permissions."
    },
    {
      "name": "🎤 Entities — ArtistProfile",
      "description": "🎧 Manage Artist Profiles, bios, socials, and music branding."
    },
    {
      "name": "🙏 Entities — HolyAIConversation",
      "description": "✨ Store and retrieve Holy AI chat threads and conversation history."
    },
    {
      "name": "💎 Entities — WWPSubscription",
      "description": "👑 Manage fan subscriptions to WWP Creators."
    },
    {
      "name": "🎉 Entities — Event",
      "description": "📅 Create and manage live or in-person Events, dates, and details."
    },
    {
      "name": "💸 Entities — Withdrawal",
      "description": "🏦 Track creator/user payout and Withdrawal requests."
    },
    {
      "name": "🚗 Entities — CarServiceAppointment",
      "description": "🔧 Book and manage Car Service Appointments and vehicle service records."
    },
    {
      "name": "📈 Entities — MusicStream",
      "description": "🎧 Track Music Stream plays, analytics, and listener sessions."
    },
    {
      "name": "🛡️ Entities — VerificationSettings",
      "description": "⚙️ Configure platform-wide Verification rules and requirements."
    },
    {
      "name": "📻 Entities — Playlist",
      "description": "🎶 Create and curate Music Playlists and track collections."
    },
    {
      "name": "💵 Entities — ListenerPayment",
      "description": "💳 Manage Listener Payment records and payout tracking."
    },
    {
      "name": "✏️ Entities — NameChangeRequest",
      "description": "🪪 Review and manage user Name Change Requests."
    },
    {
      "name": "🗂️ Entities — VaultFile",
      "description": "🔒 Manage encrypted/private Vault Files and stored assets."
    },
    {
      "name": "🗨️ Entities — GroupMessage",
      "description": "💬 Real-time Group chat messages and history."
    },
    {
      "name": "🎯 Entities — CoachingSession",
      "description": "🧠 Schedule and manage 1-on-1 or group Coaching Sessions."
    },
    {
      "name": "👥 Entities — Group",
      "description": "🌐 Create and manage community Groups and memberships."
    },
    {
      "name": "💼 Entities — JobPosting",
      "description": "📢 Publish and manage open Job Postings and listings."
    },
    {
      "name": "🤝 Entities — FollowRequest",
      "description": "➕ Manage pending and accepted user Follow Requests."
    },
    {
      "name": "📶 Entities — LiveSignal",
      "description": "📡 WebRTC / real-time Live Signal records for streaming sessions."
    },
    {
      "name": "🔴 Entities — LiveSession",
      "description": "🎥 Manage active and scheduled Live streaming sessions."
    },
    {
      "name": "📌 Entities — GroupPost",
      "description": "📝 Manage posts shared inside community Groups."
    },
    {
      "name": "🎚️ Entities — MusicSettings",
      "description": "🎛️ Configure Music platform settings, streaming rules, and defaults."
    },
    {
      "name": "🔐 Entities — VaultSettings",
      "description": "⚙️ Configure Vault storage quotas and security preferences."
    },
    {
      "name": "🎛️ Entities — MasteringOrder",
      "description": "🎧 Manage audio Mastering Orders, statuses, and deliverables."
    },
    {
      "name": "📅 Entities — Appointment",
      "description": "⏰ Book and manage general client Appointments."
    },
    {
      "name": "🛠️ Entities — Service",
      "description": "⚡ Manage bookable Services, pricing, and descriptions."
    },
    {
      "name": "💭 Entities — LiveComment",
      "description": "🔴 Real-time viewer comments during Live Sessions."
    },
    {
      "name": "💬 Entities — TrackComment",
      "description": "🎵 Fan comments on individual Music Tracks."
    },
    {
      "name": "❤️ Entities — TrackLike",
      "description": "🔥 Track Like records and engagement counts."
    },
    {
      "name": "🔓 Entities — WWPUnlock",
      "description": "💎 Manage unlocked premium WWP content records."
    },
    {
      "name": "🎟️ Entities — LivePass",
      "description": "✨ Manage ticketed Live Pass access records for Live Sessions."
    },
    {
      "name": "📖 Entities — JayStory",
      "description": "🌟 Manage JayStory updates, stories, and featured moments."
    },
    {
      "name": "📬 Entities — NotificationLog",
      "description": "📋 Audit trail of sent user notifications and delivery logs."
    },
    {
      "name": "📲 Entities — PushSubscription",
      "description": "🔔 Manage Web Push device subscriptions and endpoints."
    },
    {
      "name": "👤 Entities — User",
      "description": "🌟 Manage User accounts, profiles, and core user records."
    },
    {
      "name": "⚡ Backend Functions",
      "description": "🚀 Invoke deployed serverless backend functions (checkouts, mastering, notifications, broadcasts & webhooks)."
    }
  ],
  "x-tagGroups": [
    {
      "name": "⚡ Backend Functions",
      "tags": [
        "⚡ Backend Functions"
      ]
    },
    {
      "name": "🎵 Music, Streaming & Mastering",
      "tags": [
        "🎤 Entities — ArtistProfile",
        "🎵 Entities — MusicTrack",
        "📈 Entities — MusicStream",
        "🎚️ Entities — MusicSettings",
        "📻 Entities — Playlist",
        "💬 Entities — TrackComment",
        "❤️ Entities — TrackLike",
        "🎛️ Entities — MasteringOrder",
        "💵 Entities — ListenerPayment",
        "💰 Entities — RevenuePool",
        "💸 Entities — Withdrawal"
      ]
    },
    {
      "name": "🛒 Marketplace & Ebooks",
      "tags": [
        "🛍️ Entities — MarketplaceItem",
        "⚙️ Entities — MarketplaceSettings",
        "📚 Entities — Ebook"
      ]
    },
    {
      "name": "✨ Holy AI",
      "tags": [
        "🙏 Entities — HolyAIConversation",
        "✨ Entities — HolyAISubscription"
      ]
    },
    {
      "name": "👑 WWP Creator Hub",
      "tags": [
        "🌟 Entities — WWPProfile",
        "👑 Entities — WWPCreator",
        "📝 Entities — WWPApplication",
        "📸 Entities — WWPPost",
        "💎 Entities — WWPSubscription",
        "🔓 Entities — WWPUnlock"
      ]
    },
    {
      "name": "📡 Live, Social & Community",
      "tags": [
        "🔴 Entities — LiveSession",
        "🎟️ Entities — LivePass",
        "💭 Entities — LiveComment",
        "📶 Entities — LiveSignal",
        "📰 Entities — Post",
        "💬 Entities — Message",
        "👥 Entities — Group",
        "📌 Entities — GroupPost",
        "🗨️ Entities — GroupMessage",
        "🤝 Entities — FollowRequest",
        "📖 Entities — JayStory",
        "🏆 Entities — MrMafiaTribute",
        "🎉 Entities — Event"
      ]
    },
    {
      "name": "📅 Services, Jobs & Coaching",
      "tags": [
        "🛠️ Entities — Service",
        "📅 Entities — Appointment",
        "🚗 Entities — CarServiceAppointment",
        "🎯 Entities — CoachingSession",
        "💼 Entities — JobPosting",
        "📄 Entities — JobApplication"
      ]
    },
    {
      "name": "🔐 Vault, Verification & Admin",
      "tags": [
        "🗂️ Entities — VaultFile",
        "🔗 Entities — VaultShare",
        "🔐 Entities — VaultSettings",
        "👤 Entities — User",
        "✅ Entities — VerificationRequest",
        "🛡️ Entities — VerificationSettings",
        "✏️ Entities — NameChangeRequest",
        "🔔 Entities — AdminNotification",
        "📬 Entities — NotificationLog",
        "📲 Entities — PushSubscription",
        "🚩 Entities — Report"
      ]
    }
  ]
}
