// MemoryStore — interface designed for v0.3 vector memory (pgvector / Pinecone / etc.)
// without changing how Workflows reference memory. v0.1 ships only the in-memory stub.
//
// Worker passes a MemoryStore into agent runtime via context; agents that opt into
// memory call `search` on prompt assembly and `write` on response commit.
//
// Design notes:
// - `namespace` is the partitioning unit (e.g., per-agent, per-workspace, per-workflow).
//   Concrete impls map this to their backend (pgvector schema, Pinecone index, etc.).
// - `embedding` is opaque to the platform; the impl owns embedder choice + dimensions.
//   For v0.3 we'll standardize on whichever provider the workspace policy permits.

export interface MemoryRecord {
  id: string;
  namespace: string;
  content: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

export interface MemorySearchHit {
  record: MemoryRecord;
  score: number; // similarity in [0,1]; impl-defined metric
}

export interface MemoryStore {
  write(input: {
    namespace: string;
    content: string;
    metadata?: Record<string, unknown>;
  }): Promise<MemoryRecord>;

  search(input: {
    namespace: string;
    query: string;
    topK?: number;
    /** Optional metadata filter; impl decides indexing */
    filter?: Record<string, unknown>;
  }): Promise<MemorySearchHit[]>;

  delete(input: { namespace: string; id: string }): Promise<void>;
}

/**
 * In-memory stub for v0.1. Stores nothing useful; `search` always returns []. Lets
 * agent code call `memory.search(...)` without crashing while the real impl is absent.
 */
export class InMemoryStub implements MemoryStore {
  async write(input: {
    namespace: string;
    content: string;
    metadata?: Record<string, unknown>;
  }): Promise<MemoryRecord> {
    return {
      id: crypto.randomUUID(),
      namespace: input.namespace,
      content: input.content,
      ...(input.metadata !== undefined ? { metadata: input.metadata } : {}),
      createdAt: new Date(),
    };
  }
  async search(): Promise<MemorySearchHit[]> {
    return [];
  }
  async delete(): Promise<void> {
    /* no-op */
  }
}
