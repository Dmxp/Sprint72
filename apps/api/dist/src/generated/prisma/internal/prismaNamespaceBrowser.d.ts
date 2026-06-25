import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models';
export type * from './prismaNamespace';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly Competition: "Competition";
    readonly Discipline: "Discipline";
    readonly CompetitionClass: "CompetitionClass";
    readonly Application: "Application";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const CompetitionScalarFieldEnum: {
    readonly id: "id";
    readonly slug: "slug";
    readonly shortName: "shortName";
    readonly title: "title";
    readonly description: "description";
    readonly city: "city";
    readonly venue: "venue";
    readonly startsAt: "startsAt";
    readonly registrationStartsAt: "registrationStartsAt";
    readonly registrationEndsAt: "registrationEndsAt";
    readonly status: "status";
    readonly engineModifier: "engineModifier";
    readonly suspensionModifier: "suspensionModifier";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type CompetitionScalarFieldEnum = (typeof CompetitionScalarFieldEnum)[keyof typeof CompetitionScalarFieldEnum];
export declare const DisciplineScalarFieldEnum: {
    readonly id: "id";
    readonly competitionId: "competitionId";
    readonly name: "name";
    readonly slug: "slug";
};
export type DisciplineScalarFieldEnum = (typeof DisciplineScalarFieldEnum)[keyof typeof DisciplineScalarFieldEnum];
export declare const CompetitionClassScalarFieldEnum: {
    readonly id: "id";
    readonly competitionId: "competitionId";
    readonly name: "name";
    readonly code: "code";
    readonly description: "description";
    readonly sortOrder: "sortOrder";
};
export type CompetitionClassScalarFieldEnum = (typeof CompetitionClassScalarFieldEnum)[keyof typeof CompetitionClassScalarFieldEnum];
export declare const ApplicationScalarFieldEnum: {
    readonly id: "id";
    readonly publicNumber: "publicNumber";
    readonly competitionId: "competitionId";
    readonly disciplineId: "disciplineId";
    readonly classId: "classId";
    readonly lastName: "lastName";
    readonly firstName: "firstName";
    readonly middleName: "middleName";
    readonly birthDate: "birthDate";
    readonly gender: "gender";
    readonly city: "city";
    readonly phone: "phone";
    readonly email: "email";
    readonly sportRank: "sportRank";
    readonly driverLicense: "driverLicense";
    readonly insurancePolicy: "insurancePolicy";
    readonly requestedStartNumber: "requestedStartNumber";
    readonly assignedStartNumber: "assignedStartNumber";
    readonly vehicleMake: "vehicleMake";
    readonly vehicleModel: "vehicleModel";
    readonly vehicleNumber: "vehicleNumber";
    readonly drivetrain: "drivetrain";
    readonly powerHp: "powerHp";
    readonly massKg: "massKg";
    readonly tireBrand: "tireBrand";
    readonly tireModel: "tireModel";
    readonly tireTreadwear: "tireTreadwear";
    readonly engineModified: "engineModified";
    readonly forcedInduction: "forcedInduction";
    readonly sportClutch: "sportClutch";
    readonly differentialLock: "differentialLock";
    readonly suspensionModified: "suspensionModified";
    readonly modifications: "modifications";
    readonly baseCoefficient: "baseCoefficient";
    readonly finalCoefficient: "finalCoefficient";
    readonly coefficientDetails: "coefficientDetails";
    readonly status: "status";
    readonly adminComment: "adminComment";
    readonly isPublic: "isPublic";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ApplicationScalarFieldEnum = (typeof ApplicationScalarFieldEnum)[keyof typeof ApplicationScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const JsonNullValueInput: {
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
    readonly AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
