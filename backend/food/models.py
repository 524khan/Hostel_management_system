
from django.db import models


class Food(models.Model):
    food_id = models.AutoField(primary_key=True)
    food_name = models.CharField(max_length=50)
    food_type = models.CharField(max_length=30)
    food_date = models.DateField()
    price = models.CharField(max_length=20)

    class Meta:
        managed = False
        db_table = 'FOOD'


class Menu(models.Model):
    menu_id = models.AutoField(primary_key=True)
    menu_type = models.CharField(max_length=30)
    meal_type = models.CharField(max_length=30)
    menu_date = models.DateField(null=True, blank=True)

    class Meta:
        managed = False
        db_table = 'MENU'


class MenuItem(models.Model):
    menu_item_id = models.AutoField(primary_key=True)

    food = models.ForeignKey(
        Food,
        on_delete=models.DO_NOTHING,
        db_column='FOOD_ID'
    )

    menu = models.ForeignKey(
        Menu,
        on_delete=models.DO_NOTHING,
        db_column='MENU_ID'
    )

    class Meta:
        managed = False
        db_table = 'MENU_ITEM'
