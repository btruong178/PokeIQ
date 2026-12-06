# Deployment handoff

This iteration only implements local development. It does not deploy anything or add GitHub Actions deployment workflows.

The AWS Compose file uses the `pokeiq-aws` project name, separate from local development’s `pokeiq-dev`. If you run multiple AWS-targeted instances on the same Docker host, give each a distinct project name and avoid overlapping host ports.

- Runtime: set `DYNAMODB_MODE=aws`, `AWS_REGION`, both DynamoDB table names, and the expected HTTP port. Omit `DYNAMODB_ENDPOINT`. Use a deployment platform's runtime role with access scoped to that environment's tables; don't copy developer credentials. The existing `compose.aws.yaml` is an entrypoint, not a deployment design. It reads the AWS region and table names from exported environment variables, fixes `PORT` at 80 to match its container mapping, and does not require an environment file. Pre-production and production should receive their own values from the deployment platform.
- Provision isolated pre-production and production tables before rollout. Preserve `pokemon.id` (Number) and `types.name` (String) as partition keys. Decide how to load or migrate data and set backup and rollback requirements. The development `npm run docker:seed` command rejects AWS mode and should not be used for deployment.
- Decide how branches or releases map to the two environments. Use GitHub Actions OIDC with separate, least-privilege deployment roles, distinct from runtime roles. Require review for production promotion.
- Verify the API health check and a representative populated read in pre-production before promoting. Implement automated tests and release gates in a later iteration.
