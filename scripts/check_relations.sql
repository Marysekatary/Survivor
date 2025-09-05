-- ==============================
-- DB Consistency & Relations Check
-- Run inside psql with: \i check_relations.sql
-- ==============================

-- Row counts by table
SELECT 'users' AS table, COUNT(*) FROM users
UNION ALL
SELECT 'founders', COUNT(*) FROM founders
UNION ALL
SELECT 'investors', COUNT(*) FROM investors
UNION ALL
SELECT 'startups', COUNT(*) FROM startups
UNION ALL
SELECT 'news', COUNT(*) FROM news
UNION ALL
SELECT 'partners', COUNT(*) FROM partners
UNION ALL
SELECT 'events', COUNT(*) FROM events;

-- Users without founder or investor
SELECT COUNT(*) AS users_without_link
FROM users
WHERE founder_id IS NULL AND investor_id IS NULL;

-- Founders without startup
SELECT COUNT(*) AS founders_without_startup
FROM founders
WHERE startup_id IS NULL;

-- News without startup
SELECT COUNT(*) AS news_without_startup
FROM news
WHERE startup_id IS NULL;

-- Sample user → founder → startup link
SELECT u.id AS user_id, u.name AS user_name, f.name AS founder_name, s.name AS startup_name
FROM users u
LEFT JOIN founders f ON u.founder_id = f.id
LEFT JOIN startups s ON f.startup_id = s.id
LIMIT 10;

-- Sample user → investor link
SELECT u.id AS user_id, u.name AS user_name, i.name AS investor_name
FROM users u
LEFT JOIN investors i ON u.investor_id = i.id
LIMIT 10;

-- Sample startup → news link
SELECT s.id AS startup_id, s.name AS startup_name, n.title AS news_title
FROM startups s
LEFT JOIN news n ON s.id = n.startup_id
LIMIT 10;
