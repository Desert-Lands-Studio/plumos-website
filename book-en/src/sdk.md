# PlumOS SDK <span class="st ex">Experimental</span>

A kit for building programs for PlumOS: headers and libraries, CMake files, templates and the `plumsdk` tool.
Version 0.1.0. **It cannot be downloaded yet:** it is built from closed source and there is no archive on the site.

## What you can create

| What | Language | Command |
|---|---|---|
| Application | C | `plumsdk new app Name` |
| Game | C, Prism engine | `plumsdk new game Name` |
| Driver | Rust | `plumsdk new driver Name` |
| Service | Rust | `plumsdk new service Name` |

## Building an application

```sh
cmake -S templates/hello-game -B build \
    -DCMAKE_TOOLCHAIN_FILE=$PLUM_SDK/cmake/PlumOS-x86_64.toolchain.cmake \
    -DCMAKE_BUILD_TYPE=Release
cmake --build build
```

The result is the bundle `build/Name.plm`: an `Info.plconf` description and the program in `Contents/App`.

## Limits

- C and Rust programs build for `x86_64-plumos` only; the aarch64 path for C is not supported yet.
- `plumsdk pack` makes a `.plm` bundle, while publishing needs a `.plpkg` package. There is no automatic step between them yet.

See also the [ABI reference](handbook/reference/abi.md) and the [developers page](developers.md).
