dev:
	pnpm dev

build:
	pnpm build

upgrade:
	pnpm upgrade

install:
	pnpm install

remote-config:
	cp config.remote vite.config.ts

local-config:
	cp config.bk vite.config.ts
