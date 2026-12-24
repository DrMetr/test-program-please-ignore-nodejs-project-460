.PHONY: install

install:
	npm ci

publish:
	npm publish --dry-run

lint:
	npx oxlint && npx oxfmt --check

lint-fix:
	npx oxfmt && npx oxlint --fix

