# Проверка привязки заказчиков

Локальный прогон 21.10.2026, http://localhost:5173/. Пароль тестовых учёток: `123456`.

| Файл | Что на экране |
| --- | --- |
| `01-login.png` | Вход, заголовок вкладки Service support application |
| `02-admin-dashboard.png` | Шапка Service support application, панель администратора |
| `03-staff-list.png` | Сотрудники до назначения, колонка «Заказчики» пустая |
| `04-assign-clients-dialog.png` | Выбор заказчика в карточке сотрудника |
| `05-staff-assigned.png` | `staff` — Default Client Company, `staff2` — OOO Global Tech, `staff3` без заказчиков |
| `07-staff-in-progress.png` | `staff` видит в работе только Default Client Company |
| `08-staff-history.png` | История `staff` только по Default Client Company |
| `09-staff2-no-new.png` | У `staff2` нет новых заявок чужого заказчика |
| `10-staff2-in-progress.png` | `staff2` видит в работе только OOO Global Tech |
| `11-client-new-appeal.png` | Заказчик `client2` создаёт заявку |
| `12-client-posted-appeal.png` | Заявка №11, OOO Global Tech, «Насос №2» |
| `13-staff2-sees-new-appeal.png` | `staff2` видит заявку №11 |
| `14-staff-does-not-see-other-client.png` | `staff` видит только свои две заявки, заявки №11 нет |

`staff3` без привязки: новые, в работе и история — пустые списки (проверено запросами API под его токеном).

Схема дополнения: `staff_clients.sql`.
