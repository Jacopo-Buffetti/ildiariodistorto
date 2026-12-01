import mongoose, { Model, model, Schema } from "mongoose";

import type { TaleTranslations, Translation } from "@/i18n/translations";
import type { Tales as TaleType } from "@/schemas/tales";

// Re-export client-safe type for backward compatibility
export type { TalesClass } from "@/schemas/tales";

/** Server-side type that allows ObjectId for _id (used in controllers) */
export type TaleDocument = TaleType & {
  _id?: mongoose.Types.ObjectId | string;
};

/** Internal MongoDB document type */
interface Itale extends Omit<TaleType, "id" | "role"> {
  _id: mongoose.Types.ObjectId;
  role?: mongoose.Types.ObjectId | string;
  order?: number;
  translations?: TaleTranslations;
}

const TranslationMongooseSchema = new Schema<Translation>(
  {
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    published: { type: Boolean, default: false },
  },
  { _id: false }
);

const TranslationsMongooseSchema = new Schema<TaleTranslations>(
  {
    es: { type: TranslationMongooseSchema, default: undefined },
    en: { type: TranslationMongooseSchema, default: undefined },
  },
  { _id: false }
);

const TaleMongooseSchema = new Schema<Itale>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    order: { type: Number, default: 0 },
    type: { type: String },
    CoverImage: {
      url: String,
      path: String,
      relativePath: String,
      name: String,
    },
    published: { type: Boolean, default: true },
    translations: {
      type: TranslationsMongooseSchema,
      default: undefined,
      select: false,
    },
  },
  {
    timestamps: true,
    collection: "tales",
  }
);

/** `id` virtual as hex string — available with lean({ virtuals: true }) */
TaleMongooseSchema.virtual("id").get(function (this: Itale) {
  return this._id.toHexString();
});

export const Tale: Model<Itale> =
  (mongoose.models["Tales"] as Model<Itale>) ??
  model<Itale>("Tales", TaleMongooseSchema);

export type ReorderItem = { id: string; order: number };
