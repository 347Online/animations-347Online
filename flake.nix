{
  description = "Animated Videos as Companion Pieces to posts on 347Online.me";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/26.05-pre";
    flake-parts.url = "github:hercules-ci/flake-parts";
  };

  outputs =
    inputs@{
      flake-parts,
      ...
    }:
    flake-parts.lib.mkFlake { inherit inputs; } {
      imports = [ ];

      systems = [
        "x86_64-linux"
        "aarch64-linux"
        "aarch64-darwin"
        "x86_64-darwin"
      ];

      perSystem =
        { pkgs, ... }:
        {
          devShells.default = pkgs.mkShell {
            buildInputs = with pkgs; [
              yarn
            ];
          };
        };
    };
}
