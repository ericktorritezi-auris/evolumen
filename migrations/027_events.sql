-- 2.6.0: Eventos e palestras (EvoLumen Corporate). Terceiro tipo de cadastro, vendido por link, sem vitrine.
ALTER TABLE courses DROP CONSTRAINT IF EXISTS courses_product_type_ck;
ALTER TABLE courses ADD CONSTRAINT courses_product_type_ck CHECK (product_type IN ('course','download','event'));
-- Valor da palestra presencial (o valor online fica em price_cents). Vazio = só online.
ALTER TABLE courses ADD COLUMN IF NOT EXISTS price_presencial_cents INT CHECK (price_presencial_cents IS NULL OR price_presencial_cents >= 0);
-- Modalidade escolhida na compra de uma palestra (nula nos demais pedidos).
ALTER TABLE orders ADD COLUMN IF NOT EXISTS modality TEXT;
ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_modality_check;
ALTER TABLE orders ADD CONSTRAINT orders_modality_check CHECK (modality IS NULL OR modality IN ('online','presencial'));
