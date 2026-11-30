import oracledb
try:
   con=oracledb.connect(user="HOSTEL_MANAGEMENT_SYSTEM",password="HOSTEL@123",dsn="localhost:1521/ORCLPDB")
except ConnectionError as err:
   print("your connerction is failed")
else:
   print("your connection is seccefully")

cur=con.cursor()
table="""
select * from member"""

cur.execute(table)
row=cur.fetchall()
print(row)