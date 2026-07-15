## ANSWERS

### What was your approach (thought process) to tackling this project?
- First understand the business requirements and use cases.
- Define the order lifecycle, business rules and future upgradations.
- Design APIs and data model.
- Identify coding folder structurea and suitable frameworks
- Plan for scalability, fault tolerance, and observability.
- Add testing, deployment, logging and monitoring considerations.

### What assumptions did you make?
- Online web portfolio to investment his money in different shares symbol.
- To measure share quantuty and value of share along with his all interested share symbols.

### What challenges did you face when creating your solution?
- Ensuring the order splitting was both accurate and consistency of an value
- Writing comprehensive unit, integration, and end-to-end tests to cover edge cases

### If you were to migrate your code from its current standalone format to a fully functional production environment, what are some changes and controls you would put in place (e.g. security controls)?
- The sample order repository is intentionally in-memory. Replace `order.service.ts` with a database/repository adapter for PostgreSQL, MySQL, MongoDB, etc.
- terminate TLS at a trusted reverse proxy/load balancerrestrict `CORS_ORIGIN`
- use centralized logs/metrics, inject secrets through your platform like open telemetry
- run database migrations(need to write script db initial setup and migration) separately from application startup.

### If you’ve used LLMs to solve the challenge, describe how and where you’ve used it and how did
- Used it to understand and validate the order-splitting logic.
- structure the Express.js API
- Identify edge cases such as insufficient investment amounts and fractional quantities, and improve error handling.
- Helped me to review and refactor parts of the code suggest test scenarios, and improve the project documentation.
- Supporting tool for faster development and code review rather than relying on it to generate the complete solution.