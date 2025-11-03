import { Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";

export class Task extends Model<InferAttributes<Task>, InferCreationAttributes<Task>> {
  declare id: CreationOptional<string>;
  declare title: string;
  declare description: string;
  declare deadline: Date;
  declare priority: "High" | "Medium" | "Low";
  declare state: "Todo" | "In-progress" | "On-hold" | "Completed";
  declare userId: string;
  declare tagId: string;


}

/*
This is the sample json for task
{ 
  "title": "My second task",
  "description": "Some description is not here",
  "deadline": "2025-12-10",
  "priority": "Medium",
  "state": "Todo",
  "tagId":"b164c39d-f419-4c48-bda5-43b48ff27f39"
}
*/