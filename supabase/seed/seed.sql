insert into plans (id, name, monthly_price_cents, features) values
('free', 'Free', 0, '["2 modules", "basic dashboard", "limited quizzes"]'::jsonb),
('pro', 'Pro', 2900, '["all modules", "certificates", "advanced assessments"]'::jsonb),
('team', 'Team', 14900, '["organization management", "team analytics", "priority support"]'::jsonb)
on conflict (id) do nothing;

insert into modules (slug, title, description, level, duration_minutes, is_locked) values
('html-ap-forms', 'HTML for AP forms', 'Build invoice intake form and intake validation structure.', 'Beginner', 90, false),
('css-ap-dashboard', 'CSS for AP dashboard', 'Design AP aging and status dashboard views.', 'Beginner', 110, false),
('javascript-approval-workflow', 'JavaScript for workflow interactivity', 'Validate approval actions and mismatch statuses.', 'Intermediate', 120, false),
('sql-ap-reporting', 'SQL for AP reporting and aging', 'Query overdue invoices and vendor balances.', 'Intermediate', 150, false),
('python-vendor-reconciliation', 'Python for reconciliation', 'Clean AP files and reconcile vendor statements.', 'Intermediate', 160, true),
('shell-ap-file-workflows', 'Shell for AP file handling', 'Automate invoice exports and rename workflows.', 'Advanced', 95, true)
on conflict (slug) do nothing;

-- Sample lesson themes seeded in app content layer:
-- invoice intake form, approval workflow tracker, AP aging dashboard,
-- vendor reconciliation, blocked invoice monitoring, payment readiness,
-- overdue invoice query, exception review, rejected vs pending mismatch,
-- daily AP summary.
