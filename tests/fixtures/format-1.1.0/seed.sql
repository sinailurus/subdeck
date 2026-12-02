-- 样本数据全部为虚构，只使用 v1.1.0 当时就有的列
INSERT INTO subscriptions(id, name, amount, currency, cycle, next_billing_date, payment_method, category, notes, logo_file, color, url, active, created_at, updated_at)
VALUES (1, '测试订阅', 15.0, 'CNY', 'monthly', '2026-01-15', 'auto', '', '', '', '', '', 1, '2026-01-01T00:00:00', '2026-01-01T00:00:00');
INSERT INTO settings(key, value) VALUES ('base_currency', 'CNY');
