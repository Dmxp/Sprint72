"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JsonNullValueFilter = exports.NullsOrder = exports.QueryMode = exports.JsonNullValueInput = exports.SortOrder = exports.ApplicationScalarFieldEnum = exports.CompetitionClassScalarFieldEnum = exports.DisciplineScalarFieldEnum = exports.CompetitionScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.Decimal = void 0;
const runtime = require("@prisma/client/runtime/index-browser");
exports.Decimal = runtime.Decimal;
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    Competition: 'Competition',
    Discipline: 'Discipline',
    CompetitionClass: 'CompetitionClass',
    Application: 'Application'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.CompetitionScalarFieldEnum = {
    id: 'id',
    slug: 'slug',
    shortName: 'shortName',
    title: 'title',
    description: 'description',
    city: 'city',
    venue: 'venue',
    startsAt: 'startsAt',
    registrationStartsAt: 'registrationStartsAt',
    registrationEndsAt: 'registrationEndsAt',
    status: 'status',
    engineModifier: 'engineModifier',
    suspensionModifier: 'suspensionModifier',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.DisciplineScalarFieldEnum = {
    id: 'id',
    competitionId: 'competitionId',
    name: 'name',
    slug: 'slug'
};
exports.CompetitionClassScalarFieldEnum = {
    id: 'id',
    competitionId: 'competitionId',
    name: 'name',
    code: 'code',
    description: 'description',
    sortOrder: 'sortOrder'
};
exports.ApplicationScalarFieldEnum = {
    id: 'id',
    publicNumber: 'publicNumber',
    competitionId: 'competitionId',
    disciplineId: 'disciplineId',
    classId: 'classId',
    lastName: 'lastName',
    firstName: 'firstName',
    middleName: 'middleName',
    birthDate: 'birthDate',
    gender: 'gender',
    city: 'city',
    phone: 'phone',
    email: 'email',
    sportRank: 'sportRank',
    driverLicense: 'driverLicense',
    insurancePolicy: 'insurancePolicy',
    requestedStartNumber: 'requestedStartNumber',
    assignedStartNumber: 'assignedStartNumber',
    vehicleMake: 'vehicleMake',
    vehicleModel: 'vehicleModel',
    vehicleNumber: 'vehicleNumber',
    drivetrain: 'drivetrain',
    powerHp: 'powerHp',
    massKg: 'massKg',
    tireBrand: 'tireBrand',
    tireModel: 'tireModel',
    tireTreadwear: 'tireTreadwear',
    engineModified: 'engineModified',
    forcedInduction: 'forcedInduction',
    sportClutch: 'sportClutch',
    differentialLock: 'differentialLock',
    suspensionModified: 'suspensionModified',
    modifications: 'modifications',
    baseCoefficient: 'baseCoefficient',
    finalCoefficient: 'finalCoefficient',
    coefficientDetails: 'coefficientDetails',
    status: 'status',
    adminComment: 'adminComment',
    isPublic: 'isPublic',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.JsonNullValueInput = {
    JsonNull: exports.JsonNull
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.JsonNullValueFilter = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull,
    AnyNull: exports.AnyNull
};
//# sourceMappingURL=prismaNamespaceBrowser.js.map