# AML Service

Lightweight Angular 19 app for managing a sanctioned persons list (add, delete, update, check existence).

## Features
\- Add names to in\-memory list after backend POST returns id  
\- Update names in in\-memory list after backend PUT returns updated name
\- Delete names (optimistic removal)  
\- Check if a name exists via `SanctionService.checkName`  
\- Basic unit tests for service and component

## Tech Stack
\- Angular 19  
\- TypeScript  
\- RxJS  
\- Functional HTTP providers (`provideHttpClient`, `provideHttpClientTesting`)

## Getting Started
```bash
npm install
npm start
Open http://localhost:4200/
