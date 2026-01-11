class Graph {
  constructor(directed = false) {
    this.directed = directed;
    this.adj = new Map();
  }

  addVertex(v) {
    if (!this.adj.has(v)) this.adj.set(v, new Set());
  }

  hasVertex(v) {
    return this.adj.has(v);
  }

  addEdge(u, v) {
    this.addVertex(u);
    this.addVertex(v);
    this.adj.get(u).add(v);
    if (!this.directed) this.adj.get(v).add(u);
  }

  removeEdge(u, v) {
    if (this.adj.has(u)) this.adj.get(u).delete(v);
    if (!this.directed && this.adj.has(v)) this.adj.get(v).delete(u);
  }

  hasEdge(u, v) {
    return this.adj.has(u) && this.adj.get(u).has(v);
  }

  vertices() {
    return Array.from(this.adj.keys());
  }

  toString() {
    const lines = [];
    for (const [k, vals] of this.adj.entries()) {
      lines.push(`${k}: ${Array.from(vals).join(', ')}`);
    }
    return lines.join('\n');
  }

  print() {
    console.log(this.toString());
  }

  dfs(start) {
    if (!this.adj.has(start)) this.addVertex(start);
    const visited = new Set();
    const order = [];
    const stack = [start];
    while (stack.length) {
      const node = stack.pop();
      if (!visited.has(node)) {
        visited.add(node);
        order.push(node);
        const neighbors = this.adj.get(node) ? Array.from(this.adj.get(node)) : [];
        for (let i = neighbors.length - 1; i >= 0; i--) {
          const n = neighbors[i];
          if (!visited.has(n)) stack.push(n);
        }
      }
    }
    return order;
  }

  bfs(start) {
    if (!this.adj.has(start)) this.addVertex(start);
    const visited = new Set([start]);
    const order = [];
    const queue = [start];
    while (queue.length) {
      const node = queue.shift();
      order.push(node);
      const neighbors = this.adj.get(node) ? Array.from(this.adj.get(node)) : [];
      for (const n of neighbors) {
        if (!visited.has(n)) {
          visited.add(n);
          queue.push(n);
        }
      }
    }
    return order;
  }
}

module.exports = Graph;
