# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

WordPress engineers, agencies, and headless/WooCommerce/Elementor builders modeling structured relationships across posts, users, and terms—alongside editorial teams using the `wp-admin` relationship UI and setup wizard.

## Product Purpose

Native Content Relationships provides a first-class, dedicated relational layer for WordPress so sites outgrow `post_meta` arrays and taxonomy abuse. It combines a composite-indexed relational database table, constraint-enforced relationship types, developer APIs (`WP_Query`, REST, GraphQL, WP-CLI, Fluent API, Elementor), and intuitive `wp-admin` tooling (relationship manager, setup wizard, and AI suggestions).

## Positioning

Infrastructure-grade WordPress content modeling built around a dedicated indexed relational table (`type_lookup` covering indexes, SQL-native validations, and object-cache integration) rather than meta/taxonomy workarounds—bridging high-scale backend ergonomics with visual `wp-admin` management and AI-assisted relationship discovery.

## Operating Context

- **Code & Headless Integration:** Developers register semantic relationship types, enforce cardinality (`1:1`, `1:N`, `M:N`, max counts, directional sync), query via `content_relation` in `WP_Query`, embed relations in REST (`?naticore_relations=1` / `?_embed=relations`), or run bulk WP-CLI operations.
- **WordPress Admin (`wp-admin`):** Site builders and editors attach/browse relationships, inspect status/health, run the setup wizard (`class-wizard.php`), and review AI suggestions (`class-ai-suggestions.php`).
- **Distribution & Quality Pipeline:** Published on WordPress.org (`https://wordpress.org/plugins/native-content-relationships/`, SVN working copy at `/home/user/development/Projects/testwp/svn-repo`) with PHPStan (`--level=5`) and WPCS (`phpcs.xml`).

## Capabilities and Constraints

- **Relational Core:** Dedicated indexed table (`includes/core/class-database.php`), bidirectional sync, constraints, expiration, cloning, revision history, webhooks, and lightweight relationship metadata.
- **Ecosystem Surfaces:** REST API (`class-rest-api.php`), GraphQL (`class-graphql.php`), WP-CLI (`includes/cli/class-wp-cli.php`), Elementor dynamic tags (`includes/elementor/`), frontend shortcodes/templates/fluent API (`includes/frontend/`).
- **Hard Constraints:** WordPress 5.0–7.0 compatibility, PHP 7.4+ support, WordPress.org Plugin Check / WPCS / PHPStan level-5 compliance, GPLv2+ licensing, and zero regression to P0 query/integrity guarantees.

## Brand Commitments

- **Name:** Native Content Relationships (`native-content-relationships` slug, Author: Chetan Upare).
- **Plugin URI:** `https://chetanupare.github.io/WP-Native-Content-Relationships/`

## Evidence on Hand

- Implemented plugin codebase (`includes/`, `assets/`, `benchmarks/`, `tests/test-p0-regressions.php`, `composer.json`, `phpcs.xml`, `phpstan.neon`).
- Product, audit, and roadmap documentation (`README.md`, `readme.txt`, `PRODUCT_IA_AUDIT.md`, `FINAL_V1.5_PRODUCT_HEALTH_ROADMAP.md`, `V1.5.0_WIZARD_IMPLEMENTATION_PLAN.md`).
- WordPress.org SVN working copy at `/home/user/development/Projects/testwp/svn-repo`.

## Product Principles

1. **Dedicated Relational Integrity Over Meta Hacks:** Never store relationship graphs in `post_meta`; keep SQL-native indexes, constraints, and cache invalidation as the single source of truth.
2. **Sub-2ms Scale Discipline:** Admin UI, hooks, and API integrations must add negligible overhead on frontend and high-volume sites.
3. **Developer & Builder Ergonomics Together:** Every core capability should feel native in PHP/REST/GraphQL/WP-CLI and approachable in `wp-admin`.
4. **WordPress.org & Static-Analysis Hygiene:** Maintain PHP 7.4+ compatibility, PHPStan level-5 cleanliness, and WPCS compliance before every release.
