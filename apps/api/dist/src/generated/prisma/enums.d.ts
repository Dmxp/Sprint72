export declare const CompetitionStatus: {
    readonly DRAFT: "DRAFT";
    readonly REGISTRATION_OPEN: "REGISTRATION_OPEN";
    readonly REGISTRATION_CLOSED: "REGISTRATION_CLOSED";
    readonly FINISHED: "FINISHED";
    readonly ARCHIVED: "ARCHIVED";
};
export type CompetitionStatus = (typeof CompetitionStatus)[keyof typeof CompetitionStatus];
export declare const ApplicationStatus: {
    readonly SUBMITTED: "SUBMITTED";
    readonly UNDER_REVIEW: "UNDER_REVIEW";
    readonly CHANGES_REQUESTED: "CHANGES_REQUESTED";
    readonly APPROVED: "APPROVED";
    readonly REJECTED: "REJECTED";
    readonly TECH_PASSED: "TECH_PASSED";
    readonly TECH_FAILED: "TECH_FAILED";
    readonly WITHDRAWN: "WITHDRAWN";
};
export type ApplicationStatus = (typeof ApplicationStatus)[keyof typeof ApplicationStatus];
export declare const Drivetrain: {
    readonly FWD: "FWD";
    readonly RWD: "RWD";
    readonly AWD: "AWD";
};
export type Drivetrain = (typeof Drivetrain)[keyof typeof Drivetrain];
export declare const Gender: {
    readonly MALE: "MALE";
    readonly FEMALE: "FEMALE";
};
export type Gender = (typeof Gender)[keyof typeof Gender];
