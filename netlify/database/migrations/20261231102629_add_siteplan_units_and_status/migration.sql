WITH catalog(kode, blok, no, lb, lt) AS (
	VALUES
		('A1/1', 'A1', 1, 380, 298),
		('A1/2', 'A1', 2, 380, 200),
		('A1/3', 'A1', 3, 380, 200),
		('A1/5', 'A1', 5, 380, 200),
		('A1/6', 'A1', 6, 380, 200),
		('A1/7', 'A1', 7, 380, 200),
		('A1/8', 'A1', 8, 380, 300),
		('A2/1', 'A2', 1, 200, 253),
		('A2/2', 'A2', 2, 200, 153),
		('A2/3', 'A2', 3, 200, 153),
		('A2/5', 'A2', 5, 200, 153),
		('A2/6', 'A2', 6, 200, 153),
		('A2/7', 'A2', 7, 200, 153),
		('A2/8', 'A2', 8, 200, 153),
		('A2/9', 'A2', 9, 200, 153),
		('A2/10', 'A2', 10, 200, 187),
		('B1/1', 'B1', 1, 380, 298),
		('B1/2', 'B1', 2, 380, 200),
		('B1/3', 'B1', 3, 380, 200),
		('B1/5', 'B1', 5, 380, 200),
		('B1/6', 'B1', 6, 380, 200),
		('B1/7', 'B1', 7, 380, 200),
		('B1/8', 'B1', 8, 380, 300),
		('B2/1', 'B2', 1, 200, 253),
		('B2/2', 'B2', 2, 200, 153),
		('B2/3', 'B2', 3, 200, 153),
		('B2/5', 'B2', 5, 200, 153),
		('B2/6', 'B2', 6, 200, 153),
		('B2/7', 'B2', 7, 200, 153),
		('B2/8', 'B2', 8, 200, 153),
		('B2/9', 'B2', 9, 200, 187),
		('B3/1', 'B3', 1, 200, 253),
		('B3/2', 'B3', 2, 200, 153),
		('B3/3', 'B3', 3, 200, 153),
		('B3/5', 'B3', 5, 200, 153),
		('B3/6', 'B3', 6, 200, 153),
		('B3/7', 'B3', 7, 200, 153),
		('B3/8', 'B3', 8, 200, 203),
		('B5/1', 'B5', 1, 158, 178),
		('B5/2', 'B5', 2, 158, 120),
		('B5/3', 'B5', 3, 158, 120),
		('B5/5', 'B5', 5, 158, 120),
		('B5/6', 'B5', 6, 158, 120),
		('B5/7', 'B5', 7, 158, 120),
		('B5/8', 'B5', 8, 158, 120),
		('B5/9', 'B5', 9, 158, 180),
		('B6/1', 'B6', 1, 158, 178),
		('B6/2', 'B6', 2, 158, 120),
		('B6/3', 'B6', 3, 158, 120),
		('B6/5', 'B6', 5, 158, 120),
		('B6/6', 'B6', 6, 158, 120),
		('B6/7', 'B6', 7, 158, 120),
		('B6/8', 'B6', 8, 158, 164),
		('B7/1', 'B7', 1, 158, 178),
		('B7/2', 'B7', 2, 158, 120),
		('B7/3', 'B7', 3, 158, 120),
		('B7/5', 'B7', 5, 158, 120),
		('B7/6', 'B7', 6, 158, 120),
		('B7/7', 'B7', 7, 158, 120),
		('B7/8', 'B7', 8, 158, 164),
		('B8/1', 'B8', 1, 158, 178),
		('B8/2', 'B8', 2, 158, 120),
		('B8/3', 'B8', 3, 158, 120),
		('B8/5', 'B8', 5, 158, 120),
		('B8/6', 'B8', 6, 158, 120),
		('B8/7', 'B8', 7, 158, 120),
		('B8/8', 'B8', 8, 158, 165),
		('B9/1', 'B9', 1, 158, 178),
		('B9/2', 'B9', 2, 158, 120),
		('B9/3', 'B9', 3, 158, 120),
		('B9/5', 'B9', 5, 158, 120),
		('B9/6', 'B9', 6, 158, 120),
		('B9/7', 'B9', 7, 158, 120),
		('B9/8', 'B9', 8, 158, 164),
		('B9/9', 'B9', 9, 158, 240),
		('B9/10', 'B9', 10, 158, 160),
		('B9/11', 'B9', 11, 158, 240)
),
existing_active AS (
	SELECT
		u,
		UPPER(u->>'kode') AS kode_upper,
		u->>'blok' AS blok,
		(u->>'no')::int AS no
	FROM "unit_lists" l,
	LATERAL jsonb_array_elements(l."units") AS u
	WHERE l."id" = 'active'
),
enriched_existing AS (
	SELECT
		e.blok,
		e.no,
		jsonb_set(
			e.u,
			'{status}',
			to_jsonb(
				CASE
					WHEN (e.u->>'status') IN ('available', 'hold', 'sold', 'hold_developer') THEN e.u->>'status'
					WHEN (e.u->>'price')::bigint <= 0 THEN 'hold_developer'
					ELSE COALESCE(
						(SELECT s."status" FROM "unit_stock" s WHERE UPPER(s."kode") = e.kode_upper LIMIT 1),
						'available'
					)
				END
			),
			true
		) AS unit_obj
	FROM existing_active e
),
missing_units AS (
	SELECT
		c.blok,
		c.no,
		jsonb_build_object(
			'kode', c.kode,
			'blok', c.blok,
			'no', c.no,
			'lb', c.lb,
			'lt', c.lt,
			'price', 0,
			'subsidi_kpr', 0,
			'status', 'hold_developer'
		) AS unit_obj
	FROM catalog c
	WHERE NOT EXISTS (
		SELECT 1 FROM existing_active e WHERE e.kode_upper = UPPER(c.kode)
	)
),
combined AS (
	SELECT blok, no, unit_obj FROM enriched_existing
	UNION ALL
	SELECT blok, no, unit_obj FROM missing_units
),
merged_json AS (
	SELECT jsonb_agg(unit_obj ORDER BY blok ASC, no ASC) AS units
	FROM combined
)
UPDATE "unit_lists" l
SET
	"units" = m.units,
	"revision" = l."revision" + 1
FROM merged_json m
WHERE l."id" IN ('active', 'default') AND m.units IS NOT NULL;
