import mongoose, { Document } from 'mongoose';
export interface IStudent extends Document {
    name: string;
    email: string;
    courses: mongoose.Types.ObjectId[];
}
declare const _default: mongoose.Model<IStudent, {}, {}, {}, mongoose.Document<unknown, {}, IStudent, {}, mongoose.DefaultSchemaOptions> & IStudent & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IStudent>;
export default _default;
//# sourceMappingURL=Student.d.ts.map