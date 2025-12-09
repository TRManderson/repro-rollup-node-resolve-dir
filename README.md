# repro-rollup-node-resolve-dir

This repo is a reproduction of a bug in Rollup's node-resolve plugin.

`node-resolve` relies on the `resolve` node.js package which does not replicate current node import
semantics when importing from directories nested inside a package containing a package.json