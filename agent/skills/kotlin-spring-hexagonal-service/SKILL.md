---
name: kotlin-spring-hexagonal-service
description: Design, implement, or review Kotlin Spring Boot use cases with hexagonal architecture, DDD aggregates, ports and adapters. Use when deciding where business rules, mappings, persistence or client boundaries belong. For general Spring configuration and debugging, use kotlin-spring-backend.
---

# Kotlin Spring hexagonal services

Start with the closest existing use case. Trace its entry point, business decision, external effects and tests. Follow the repository's package structure and dependency direction. Do not convert an unrelated service to hexagonal architecture or add an interface for every class.

Use [Kotlin Spring Backend](../kotlin-spring-backend/SKILL.md) for stack discovery, validation, transaction semantics and client configuration. Keep the project's blocking, suspending or reactive execution model. No database, HTTP client, test library or build version is required by this skill.

## Place the behavior

- **Inbound adapter:** Decode the HTTP request, message or scheduled trigger. Validate its shape, obtain the trusted caller identity and translate it into a use-case input. Map the outcome to the external contract.
- **Application use case:** Coordinate reads, domain decisions and writes. Make transaction boundaries, ordering, retries and externally visible effects explicit. A concrete class can serve as the entry point.
- **Domain:** Put invariants and state transitions on the aggregate or value object that owns them. Use a domain service when a rule spans objects and has no natural owner. Keep domain types independent of Spring, adapter packages and configuration.
- **Outbound port:** Define the operation the use case needs, in its vocabulary. Keep the contract on the consuming side. Expose domain values and meaningful outcomes, not HTTP responses, database queries or vendor exceptions.
- **Outbound adapter:** Implement the port using the existing client, repository or messaging technology. Own serialization, storage mapping and translation of known infrastructure failures.
- **Spring configuration:** Wire dependencies through constructors. Use the existing component scanning or bean configuration and qualify competing implementations. Bind endpoint addresses, deadlines and credentials outside the domain.

## Example: reserve a library copy

A checkout needs to know whether it obtained a copy, not how to update a row. For a service where missing and already reserved copies have the same outcome, the application port can be:

```kotlin
interface CopyReservations {
    fun reserveIfAvailable(copyId: String, readerId: String): Boolean
}
```

The use case checks borrowing eligibility first. The adapter makes the availability check and reservation one atomic operation. A conditional SQL update or a conditional document update can implement the same contract. A separate read followed by an unconditional save lets two callers win.

Return `false` only when the copy was unavailable, never for a timeout. If callers need to distinguish a missing copy, an existing reservation by the same reader or a conflict, model those outcomes explicitly. For retryable requests, preserve the service's idempotency contract.

## Implement the boundaries

- Keep wire DTOs and storage records in their adapters. Put pure `toDomain()` and `toEntity()` mappings beside those types. Preserve persisted identifiers, enum encodings, nullability and defaults. Do not expose a lazy persistence object outside its session.
- For concurrent writes, check the affected row count, version or returned document. For a leased job, claim only eligible work atomically and reject stale completion after another worker takes over. Use the project's clock for time-sensitive decisions.
- For outbound calls, distinguish absence, business rejection, malformed responses and service failure. Handle empty bodies according to the contract. Preserve causes without returning or logging raw payloads. Retry only transient failures when repeating the effect is safe.
- When a write and a message must both succeed, identify what happens if either fails. Reuse the service's consistency mechanism. A local database transaction does not roll back a remote call.

## Verify the use case

1. Test the rule without Spring where possible. Use deterministic fixtures and the existing test framework. Check that rejected requests produce no forbidden writes or messages.
2. Test the adapter against the relevant boundary: mapping and error responses for a client, or actual persistence semantics for a repository. For the reservation example, two competing readers must not both succeed.
3. Check the affected entry point's public outcome and the persisted or published effect. Preserve the existing wire and storage contracts unless changing them is part of the task. Report which checks ran and what remains unverified.
