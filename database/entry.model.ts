import {Schema, model, models, Document} from "mongoose";

export interface IEntry extends Document {
    id: number,
    slug: string,
    gameName: string,
    coverUrl: string,
    platform: string[],
    genre: string,
    releaseDate: string,
    imageUrl: string,
    sourceUrl: string,
    otherResources: string,
    privacyValue: string,
    immersiveValue: string,
    ludicValue: string,
    createdAt: Date,
    updatedAt: Date
}

const EntrySchema = new Schema<IEntry>(
    {
        id: {
            type: Number,
            unique: true
        },
        slug: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
        },
        gameName: {
            type: String,
            required: [true, "Game name is required"],
            trim: true,
            maxLength: [50, "Game name is too long"],
        },
        coverUrl: {
            type: String,
            trim: true,
        },
        platform: {
            type: [String],
            trim: true,
            maxLength: [20, "Platform name is too long"],
            validate: {
                validator: (v: string[]) => v.length > 0,
                message: 'At least one platform item is required',
            },
        },
        genre: {
            type: String,
            trim: true,
            maxLength: [20, "Genre name is too long"],
        },
        releaseDate: {
            type: String,
            trim: true,
        },
        imageUrl: {
            type: String,
            trim: true,
            required: [true, "Image URL is required"],
        },
        sourceUrl: {
            type: String,
            trim: true,
        },
        otherResources: {
            type: String,
            trim: true,
        },
        privacyValue: {
            type: String,
            trim: true,
        },
        immersiveValue: {
            type: String,
            trim: true,
        },
        ludicValue: {
            type: String,
            trim: true,
        }
    },
    {
        timestamps: true,
    }
)

const hasValue = (val: unknown): boolean =>
    val !== null && val !== undefined && String(val).trim() !== '';

EntrySchema.pre('validate', function () {
    const hasAny =
        hasValue(this.privacyValue) ||
        hasValue(this.immersiveValue) ||
        hasValue(this.ludicValue);

    if (!hasAny) {
        this.invalidate(
            'privacyValue',
            `At least one description of the bathroom's ludonarrative value is required.`
        );
    }
});

EntrySchema.pre('save', function () {
    const entry = this as IEntry;

    if (entry.isModified('gameName') || entry.isNew) {
        entry.slug = generateSlug(entry.gameName);
    }

    if (entry.isModified('releaseDate')) {
        entry.releaseDate = normalizeDate(entry.releaseDate);
    }
});

function generateSlug(title: string): string {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
        .replace(/\s+/g, '-') // Replace spaces with hyphens
        .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
        .replace(/^-|-$/g, ''); // Remove leading/trailing hyphens
}

function normalizeDate(dateString: string): string {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
        throw new Error('Invalid date format');
    }
    return date.toISOString().split('T')[0]; // Return YYYY-MM-DD format
}

const Entry = models.Entry || model<IEntry>('Entry', EntrySchema, "BathroomEntries");

export default Entry;