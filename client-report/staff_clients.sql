-- Дополнение схемы: привязка заказчиков к сотрудникам сервисной службы.
-- Таблица создаётся TypeORM (synchronize) при запуске бэкенда.
-- Снято с локальной PostgreSQL 15, база service_tech.

CREATE TABLE public.staff_clients (
    staff_id integer NOT NULL,
    client_id integer NOT NULL,
    CONSTRAINT "PK_staff_clients" PRIMARY KEY (staff_id, client_id),
    CONSTRAINT "FK_staff_clients_staff"
        FOREIGN KEY (staff_id) REFERENCES public.staffs(id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT "FK_staff_clients_client"
        FOREIGN KEY (client_id) REFERENCES public.clients(id)
);

CREATE INDEX "IDX_staff_clients_staff_id" ON public.staff_clients (staff_id);
CREATE INDEX "IDX_staff_clients_client_id" ON public.staff_clients (client_id);

-- Пример: сотрудник 1 видит заявки заказчика 1.
-- INSERT INTO public.staff_clients (staff_id, client_id) VALUES (1, 1);
