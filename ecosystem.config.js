module.exports = {
  apps: [
    {
      name: "lotus-api",
      cwd: "./api",
      script: "server.js",
      instances: 1,
      exec_mode: "fork",
      watch: false,
      autorestart: true,
      env: {
        NODE_ENV: "production",
        PORT: 4000
      }
    }
  ]
};
