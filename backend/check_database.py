
from django.apps import apps
from django.db import connection

TABLES = [
    "MEMBER", "ROOM", "EMPLOYEES", "GUEST",
    "PAYMENT", "ROOM_ALLOCATION", "INCOME",
    "EXPENSE", "COMPLAINT", "FOOD", "MENU",
    "MENU_ITEM"
]

models = {
    m._meta.db_table.upper(): m
    for m in apps.get_models()
}

with connection.cursor() as cursor:

    for table in TABLES:
        print("\n" + "=" * 65)
        print("TABLE:", table)
        print("=" * 65)

        model = models.get(table)

        if not model:
            print("DJANGO MODEL NOT FOUND")
            continue

        cursor.execute("""
            SELECT column_name, data_type, data_length,
                   data_precision, data_scale, nullable
            FROM user_tab_columns
            WHERE table_name = :t
            ORDER BY column_id
        """, {"t": table})

        oracle_columns = cursor.fetchall()

        django_fields = {
            f.column.upper(): f for f in model._meta.fields
        }

        oracle_names = set()

        print("\nCOLUMN COMPARISON")

        for name, dtype, length, precision, scale, nullable in oracle_columns:
            oracle_names.add(name)
            field = django_fields.get(name)

            print(f"\n{name}: Oracle={dtype}, Length={length}, "
                  f"Precision={precision}, Scale={scale}, "
                  f"Nullable={nullable}")

            if not field:
                print("  MISSING IN DJANGO")
                continue

            print(f"  Django field={field.name}")
            print(f"  Django type={field.get_internal_type()}")
            print(f"  Django null={field.null}")
            print(f"  Django primary_key={field.primary_key}")
            print(f"  Django unique={field.unique}")

        print("\nDJANGO FIELDS NOT FOUND IN ORACLE")

        for name, field in django_fields.items():
            if name not in oracle_names:
                print(name, "MISSING IN ORACLE")

        print("\nORACLE CONSTRAINTS")

        cursor.execute("""
            SELECT c.constraint_type, cc.column_name,
                   rc.table_name, rcc.column_name
            FROM user_constraints c
            LEFT JOIN user_cons_columns cc
              ON c.constraint_name = cc.constraint_name
            LEFT JOIN user_constraints rc
              ON c.r_constraint_name = rc.constraint_name
            LEFT JOIN user_cons_columns rcc
              ON rc.constraint_name = rcc.constraint_name
             AND cc.position = rcc.position
            WHERE c.table_name = :t
              AND c.constraint_type IN ('P','U','R','C')
            ORDER BY c.constraint_type, c.constraint_name,
                     cc.position
        """, {"t": table})

        for row in cursor.fetchall():
            print(row)

        print("\nDJANGO MODEL CONSTRAINTS")

        for field in model._meta.fields:
            if field.primary_key:
                print("PRIMARY KEY:", field.column)

            if field.unique:
                print("UNIQUE:", field.column)

            if field.is_relation:
                print(
                    "RELATION:",
                    field.column,
                    "->",
                    field.remote_field.model._meta.db_table
                )

print("\nCHECK FINISHED")
