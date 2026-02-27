import { ReviewModel } from "./review.db";
import { CourseModel } from "./course.db";
import { UserModel } from "./user.db";

CourseModel.hasMany(ReviewModel, {
  foreignKey: 'c_id',
  as: 'reviews'
});

ReviewModel.belongsTo(CourseModel, {
  foreignKey: 'c_id',
  as: 'course'
});