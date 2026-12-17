.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1393 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1393 demo

grafico:
	./bin/ara1393 grafico > assets/grafico.svg

serve:
	./bin/ara1393 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1393 grafico > .grafico-check.svg
	diff assets/grafico.svg .grafico-check.svg
	rm -f .grafico-check.svg
	./bin/ara1393 demo > /dev/null
	./bin/ara1393 explore exemplo/sinais.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__ .grafico-check.svg
