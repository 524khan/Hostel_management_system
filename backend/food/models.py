
from django.db import models


class Food(models.Model):
    food_id = models.AutoField(primary_key=True, db_column="FOOD_ID")
    food_name = models.CharField(max_length=30, db_column="FOOD_NAME")
    food_type = models.CharField(max_length=20, db_column="FOOD_TYPE")
    food_date = models.DateField(db_column="FOOD_DATE")
    price = models.DecimalField(max_digits=10, decimal_places=2, db_column="PRICE")

    class Meta:
        managed = False
        db_table = "FOOD"

    def __str__(self):
        return self.food_name


class Menu(models.Model):
    menu_id = models.AutoField(primary_key=True, db_column="MENU_ID")
    menu_type = models.CharField(max_length=20, db_column="MENU_TYPE")
    meal_type = models.CharField(max_length=20, db_column="MEAL_TYPE")
    menu_date = models.DateField(null=True, blank=True, db_column="MENU_DATE")

    class Meta:
        managed = False
        db_table = "MENU"

    def __str__(self):
        return f"{self.menu_type} - {self.meal_type}"


class MenuItem(models.Model):
    menu_item_id = models.AutoField(primary_key=True, db_column="MENU_ITEM_ID")

    food = models.ForeignKey(
        Food,
        on_delete=models.DO_NOTHING,
        null=True,
        blank=True,
        db_column="FOOD_ID",
        related_name="menu_items"
    )

    menu = models.ForeignKey(
        Menu,
        on_delete=models.DO_NOTHING,
        null=True,
        blank=True,
        db_column="MENU_ID",
        related_name="menu_items"
    )

    class Meta:
        managed = False
        db_table = "MENU_ITEM"

    def __str__(self):
        return f"Menu item {self.menu_item_id}"
