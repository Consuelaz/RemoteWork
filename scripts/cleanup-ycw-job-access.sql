-- ============================================================
-- 清理 Supabase job_access 表中「远程.work (yuancheng.work)」源的存量权益数据
-- 背景：2026-11-30 应用户要求彻底移除该抓取源，本地 jobs-*.js 已无残留，
--       但云端 job_access 表可能仍有历史导入的 apply_url / 联系方式。
-- 用法：在 Supabase 控制台 → SQL Editor 里粘贴执行（service_role 身份）。
-- 安全：先跑第 1 段预览确认，再跑第 2 段删除。只匹配 cn-ycw- 前缀的 job_id
--       或 apply_url 含 yuancheng.work 的行，不碰其他源。
-- ============================================================

-- 【第 1 段】预览：列出将被删除的行（先执行这段确认无误）
SELECT job_id, apply_url, contact, contact_type
FROM public.job_access
WHERE job_id LIKE 'cn-ycw-%'
   OR apply_url ILIKE '%yuancheng.work%'
ORDER BY job_id;

-- 【第 2 段】删除：确认预览结果无误后执行
DELETE FROM public.job_access
WHERE job_id LIKE 'cn-ycw-%'
   OR apply_url ILIKE '%yuancheng.work%';

-- 【验证】删除后应返回 0
SELECT count(*) AS remaining
FROM public.job_access
WHERE job_id LIKE 'cn-ycw-%'
   OR apply_url ILIKE '%yuancheng.work%';
