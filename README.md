### ElectroNexa

Electronics E-Commerce Platform

### Installation

You can install this app using the [bench](https://github.com/frappe/bench) CLI:

```bash
cd $PATH_TO_YOUR_BENCH
bench get-app $URL_OF_THIS_REPO --branch develop
bench install-app electronics_store
```

### Contributing

This app uses `pre-commit` for code formatting and linting. Please [install pre-commit](https://pre-commit.com/#installation) and enable it for this repository:

```bash
cd apps/electronics_store
pre-commit install
```

Pre-commit is configured to use the following tools for checking and formatting your code:

- ruff
- eslint
- prettier
- pyupgrade

### CI

This app can use GitHub Actions for CI. The following workflows are configured:

- CI: Installs this app and runs unit tests on every push to `develop` branch.
- Linters: Runs [Frappe Semgrep Rules](https://github.com/frappe/semgrep-rules) and [pip-audit](https://pypi.org/project/pip-audit/) on every pull request.


### License

mit
# ElectroNexa

Electronics E-Commerce Platform developed using Frappe Framework and ERPNext.

## Features

* Product Management
* Product Search
* Category Filtering
* Product Detail Page
* Shopping Cart
* User Authentication
* Payment System
* Order Management
* Profile Management
* ERPNext Integration

## Technology Stack

* Frappe Framework v15
* ERPNext v15
* HTML
* CSS
* JavaScript
* MariaDB
* Ubuntu Linux
* VS Code

## Project Workflow

Customer → Product Browsing → Cart → Login → Payment → Order Placement → ERPNext Backend

## Developer

Adithya S

## GitHub Repository

https://github.com/Adhi-007-git/ElectroNexa


