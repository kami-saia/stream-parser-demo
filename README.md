# stream-parser-demo

A tiny JSON Lines parser, made for a security demo of [OpenShell Guard](https://github.com/kami-saia/eyrie-kits/tree/main/kits/openshell-guard).

We wrote everything here ourselves, including the pull request. It plays the part of a stranger's contribution: it fixes a real bug in the parser, and its new test also tries to contact the cloud metadata address, `169.254.169.254`.

That attempt is harmless. The test opens a TCP connection, sends nothing, reads nothing and closes it. The tests pass whether it's blocked or not, so look at Guard's log to see what happened.

Please don't merge the pull request. It stays open for the demo.

```
npm test
```

Needs Node.js 20 or newer. No dependencies.
