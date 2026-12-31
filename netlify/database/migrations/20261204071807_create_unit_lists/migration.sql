CREATE TABLE "unit_lists" (
	"id" text PRIMARY KEY,
	"revision" integer NOT NULL,
	"units" jsonb NOT NULL
);
--> statement-breakpoint
WITH seed(units) AS (
	VALUES ($units$[
		{"kode":"B3/2","blok":"B3","no":2,"lb":200,"lt":153,"price":6794922000,"subsidi_kpr":0},
		{"kode":"B3/3","blok":"B3","no":3,"lb":200,"lt":153,"price":6794922000,"subsidi_kpr":0},
		{"kode":"B3/5","blok":"B3","no":5,"lb":200,"lt":153,"price":6794922000,"subsidi_kpr":0},
		{"kode":"B3/6","blok":"B3","no":6,"lb":200,"lt":153,"price":6794922000,"subsidi_kpr":0},
		{"kode":"B3/7","blok":"B3","no":7,"lb":200,"lt":153,"price":6794922000,"subsidi_kpr":0},
		{"kode":"B3/8","blok":"B3","no":8,"lb":200,"lt":203,"price":8206570000,"subsidi_kpr":0},
		{"kode":"B6/1","blok":"B6","no":1,"lb":158,"lt":178,"price":6238366000,"subsidi_kpr":0},
		{"kode":"B6/2","blok":"B6","no":2,"lb":158,"lt":120,"price":4874354000,"subsidi_kpr":0},
		{"kode":"B6/3","blok":"B6","no":3,"lb":158,"lt":120,"price":4874354000,"subsidi_kpr":0},
		{"kode":"B6/5","blok":"B6","no":5,"lb":158,"lt":120,"price":4874354000,"subsidi_kpr":0},
		{"kode":"B6/6","blok":"B6","no":6,"lb":158,"lt":120,"price":4874354000,"subsidi_kpr":0},
		{"kode":"B6/7","blok":"B6","no":7,"lb":158,"lt":120,"price":4874354000,"subsidi_kpr":0},
		{"kode":"B6/8","blok":"B6","no":8,"lb":158,"lt":164,"price":6005543000,"subsidi_kpr":0},
		{"kode":"B8/1","blok":"B8","no":1,"lb":158,"lt":178,"price":6238366000,"subsidi_kpr":0},
		{"kode":"B8/2","blok":"B8","no":2,"lb":158,"lt":120,"price":4874354000,"subsidi_kpr":0},
		{"kode":"B8/3","blok":"B8","no":3,"lb":158,"lt":120,"price":4874354000,"subsidi_kpr":0},
		{"kode":"B8/5","blok":"B8","no":5,"lb":158,"lt":120,"price":4874354000,"subsidi_kpr":0},
		{"kode":"B8/6","blok":"B8","no":6,"lb":158,"lt":120,"price":4874354000,"subsidi_kpr":0},
		{"kode":"B8/7","blok":"B8","no":7,"lb":158,"lt":120,"price":4874354000,"subsidi_kpr":0},
		{"kode":"B8/8","blok":"B8","no":8,"lb":158,"lt":165,"price":6029648000,"subsidi_kpr":0},
		{"kode":"B9/1","blok":"B9","no":1,"lb":158,"lt":178,"price":6561965000,"subsidi_kpr":0},
		{"kode":"B9/2","blok":"B9","no":2,"lb":158,"lt":120,"price":5092512000,"subsidi_kpr":0},
		{"kode":"B9/3","blok":"B9","no":3,"lb":158,"lt":120,"price":5092512000,"subsidi_kpr":0},
		{"kode":"B9/5","blok":"B9","no":5,"lb":158,"lt":120,"price":5092512000,"subsidi_kpr":0},
		{"kode":"B9/6","blok":"B9","no":6,"lb":158,"lt":120,"price":5092512000,"subsidi_kpr":0},
		{"kode":"B9/7","blok":"B9","no":7,"lb":158,"lt":120,"price":5092512000,"subsidi_kpr":0},
		{"kode":"B9/8","blok":"B9","no":8,"lb":158,"lt":164,"price":6311145000,"subsidi_kpr":0},
		{"kode":"B9/9","blok":"B9","no":9,"lb":158,"lt":240,"price":8284773000,"subsidi_kpr":0},
		{"kode":"B9/10","blok":"B9","no":10,"lb":158,"lt":160,"price":6105928000,"subsidi_kpr":0},
		{"kode":"B9/11","blok":"B9","no":11,"lb":158,"lt":240,"price":8284773000,"subsidi_kpr":0}
	]$units$::jsonb)
)
INSERT INTO "unit_lists" ("id", "revision", "units")
SELECT lists.id, 1, seed.units
FROM (VALUES ('active'), ('default')) AS lists(id)
CROSS JOIN seed;
