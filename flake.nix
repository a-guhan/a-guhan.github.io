{
  description = "a-guhan.github.io: Chola history, told as sketches";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
    systems.url = "github:nix-systems/default";
  };

  outputs =
    { self, nixpkgs, systems }:
    let
      forAll = f: nixpkgs.lib.genAttrs (import systems) (system: f nixpkgs.legacyPackages.${system});
    in
    {
      # nix run: serve the working copy at http://localhost:8000
      apps = forAll (pkgs: {
        default = {
          type = "app";
          program = "${pkgs.writeShellScript "serve" ''
            echo "http://localhost:''${1:-8000}"
            exec ${pkgs.python3}/bin/python3 -m http.server "''${1:-8000}" --bind 127.0.0.1
          ''}";
        };
      });

      devShells = forAll (pkgs: {
        default = pkgs.mkShell { packages = [ pkgs.nodejs pkgs.eslint pkgs.python3 ]; };
      });

      # nix flake check: lint and tests
      checks = forAll (pkgs: {
        default = pkgs.runCommand "site-checks" { nativeBuildInputs = [ pkgs.nodejs pkgs.eslint ]; } ''
          cp -r ${self} site && chmod -R u+w site && cd site
          eslint .
          node --test
          touch $out
        '';
      });

      formatter = forAll (pkgs: pkgs.nixfmt);
    };
}
