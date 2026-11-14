<?php
namespace App\Models;

class User extends \yii\db\ActiveRecord
{
	public static function tableName() {
		return '{{%users}}';
	}

	public function getFullName() {
		return $this->firstName . ' ' . $this->lastName;
	}
}