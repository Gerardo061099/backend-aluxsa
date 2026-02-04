use db_aluxsa;

show tables;

desc folder_raiz;

desc folder_empleado;

desc recibos_nomina;

desc empleados;

select * from empleados WHERE id = 177;

/* Consultas para el historial de vacacipones */

desc historial_v;
desc empleados;
select h.id, CONCAT(e.Nombre,' ',e.apellidos) AS employee,e.dias_vacacionales AS dias_por_antiguedad,h.dias_tomados AS dias_tomados, h.semana, h.fecha from historial_v h INNER JOIN empleados e ON h.id_empleado = e.id WHERE id_empleado = 86;

delete from historial_v where id_empleado = 61 and id = 729;

show triggers;


 