# Synthetic LibreChat authentication example

Who handles sign-in for LibreChat? The two repository fixtures describe the
same fictional application at different depths. Follow the authentication
relationship from the application in each file.

1. In the [minimal example](../../examples/librechat/minimal.json),
   LibreChat uses an authentication service. Its product, version and
   configuration are unknown. The declaration gives the researcher a question
   to pursue: which service handles sign-in?
2. In the [expanded example](../../examples/librechat/expanded.json),
   the same service is identified as Keycloak. The declared protocol is OpenID
   Connect. Following the storage relationship one step further identifies
   PostgreSQL as the identity service's database.

The component and relationship IDs persist across both descriptions. The
expanded fixture still leaves role mappings and session policy open. To claim
that a particular sign-in succeeded, a researcher would need an observation
of that sign-in tied to its effective setup. Both fixtures supply declarations
only. Inference is outside their scope.
