SELECT 'opened_pr' AS kind, number, title, html_url, created_at AS event_time FROM pull_requests WHERE {{created_at}}
UNION ALL SELECT 'merged_pr',number,title,html_url,merged_at FROM pull_requests WHERE {{merged_at}}
UNION ALL SELECT 'closed_unmerged_pr',number,title,html_url,closed_at FROM pull_requests WHERE merged_at IS NULL AND {{closed_at}}
UNION ALL SELECT 'opened_issue',number,title,html_url,created_at FROM issues WHERE {{created_at}}
UNION ALL SELECT 'closed_issue',number,title,html_url,closed_at FROM issues WHERE {{closed_at}}
UNION ALL SELECT 'open_pr',number,title,html_url,created_at FROM pull_requests WHERE state='open'
UNION ALL SELECT 'open_issue',number,title,html_url,created_at FROM issues WHERE state='open'
UNION ALL SELECT 'unassigned_issue',number,title,html_url,created_at FROM issues WHERE state='open' AND array_length(assignees)=0
ORDER BY kind,event_time,number
