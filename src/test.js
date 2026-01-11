const Graph = require('./graph');

function reachable(g, start) {
  const seen = new Set();
  const q = [start];
  if (!g.hasVertex(start)) return [];
  seen.add(start);
  while (q.length) {
    const node = q.shift();
    const neighbors = g.adj.get(node) ? Array.from(g.adj.get(node)) : [];
    for (const n of neighbors) {
      if (!seen.has(n)) {
        seen.add(n);
        q.push(n);
      }
    }
  }
  return Array.from(seen);
}

function verifyTraversal(g, start, order, label) {
  const r = reachable(g, start);
  const okStart = order[0] === start;
  const okSize = order.length === r.length;
  const okUnique = new Set(order).size === order.length;
  const okCovered = r.every(v => order.includes(v));
  const ok = okStart && okSize && okUnique && okCovered;
  console.log(`${label} valid: ${ok}`);
  if (!ok) {
    console.log({ okStart, okSize, okUnique, okCovered, expectedReachable: r, order });
  }
}

console.log('--- Undirected Graph ---');
const ug = new Graph(false);
ug.addEdge('A', 'B');
ug.addEdge('A', 'C');
ug.addEdge('B', 'C');
ug.addEdge('C', 'D');
console.log('Adjacency:\n' + ug.toString());
const ugDFS = ug.dfs('A');
const ugBFS = ug.bfs('A');
console.log('DFS from A:', ugDFS.join(' -> '));
console.log('BFS from A:', ugBFS.join(' -> '));
verifyTraversal(ug, 'A', ugDFS, 'Undirected DFS');
verifyTraversal(ug, 'A', ugBFS, 'Undirected BFS');

console.log('\n--- Directed Graph ---');
dg = new Graph(true);
dg.addEdge('A', 'B');
dg.addEdge('A', 'C');
dg.addEdge('B', 'D');
dg.addEdge('C', 'D');
console.log('Adjacency:\n' + dg.toString());
const dgDFS = dg.dfs('A');
const dgBFS = dg.bfs('A');
console.log('DFS from A:', dgDFS.join(' -> '));
console.log('BFS from A:', dgBFS.join(' -> '));
verifyTraversal(dg, 'A', dgDFS, 'Directed DFS');
verifyTraversal(dg, 'A', dgBFS, 'Directed BFS');
