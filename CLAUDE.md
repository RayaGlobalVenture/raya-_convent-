# St. Mary's Convent & Primary School CRM — Project Rules

## Tech Stack
- Next.js (App Router), TypeScript (.tsx), Tailwind CSS v4, Lucide Icons
- No external UI library — build all components from scratch with Tailwind

## Localization & Domain Rules
- Currency: Indian Rupees (₹) with Indian comma format (e.g. ₹15,000 not $15,000)
- Academic year: April to March (e.g. 2026–2027)
- Classes: Nursery, KG-1, KG-2, Class 1 through Class 5
- Every student belongs to one of four Houses: Red, Blue, Green, Yellow
- Every student profile must have: Blood Group, Allergies, Emergency Contact

## User Roles (RBAC)
- PARENT — can only view their own child's data
- TEACHER — can edit attendance and logs for their assigned class only
- ADMIN — full access (Principal / Sister Mary)
- ACCOUNTANT — view/edit fees only

## Coding Standards
- Mobile-responsive layouts (use flex/grid with responsive breakpoints)
- Use realistic Indian dummy data: Aarav Sharma, Mrs. Anjali Sharma, Miss Priya, Sister Mary
- Keep each page in app/<role>/<feature>/page.tsx
- Reusable components go in app/components/
- Always run TypeScript checks before marking a module complete
