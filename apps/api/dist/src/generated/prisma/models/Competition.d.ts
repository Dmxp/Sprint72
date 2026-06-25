import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
export type CompetitionModel = runtime.Types.Result.DefaultSelection<Prisma.$CompetitionPayload>;
export type AggregateCompetition = {
    _count: CompetitionCountAggregateOutputType | null;
    _avg: CompetitionAvgAggregateOutputType | null;
    _sum: CompetitionSumAggregateOutputType | null;
    _min: CompetitionMinAggregateOutputType | null;
    _max: CompetitionMaxAggregateOutputType | null;
};
export type CompetitionAvgAggregateOutputType = {
    engineModifier: runtime.Decimal | null;
    suspensionModifier: runtime.Decimal | null;
};
export type CompetitionSumAggregateOutputType = {
    engineModifier: runtime.Decimal | null;
    suspensionModifier: runtime.Decimal | null;
};
export type CompetitionMinAggregateOutputType = {
    id: string | null;
    slug: string | null;
    shortName: string | null;
    title: string | null;
    description: string | null;
    city: string | null;
    venue: string | null;
    startsAt: Date | null;
    registrationStartsAt: Date | null;
    registrationEndsAt: Date | null;
    status: $Enums.CompetitionStatus | null;
    engineModifier: runtime.Decimal | null;
    suspensionModifier: runtime.Decimal | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type CompetitionMaxAggregateOutputType = {
    id: string | null;
    slug: string | null;
    shortName: string | null;
    title: string | null;
    description: string | null;
    city: string | null;
    venue: string | null;
    startsAt: Date | null;
    registrationStartsAt: Date | null;
    registrationEndsAt: Date | null;
    status: $Enums.CompetitionStatus | null;
    engineModifier: runtime.Decimal | null;
    suspensionModifier: runtime.Decimal | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type CompetitionCountAggregateOutputType = {
    id: number;
    slug: number;
    shortName: number;
    title: number;
    description: number;
    city: number;
    venue: number;
    startsAt: number;
    registrationStartsAt: number;
    registrationEndsAt: number;
    status: number;
    engineModifier: number;
    suspensionModifier: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type CompetitionAvgAggregateInputType = {
    engineModifier?: true;
    suspensionModifier?: true;
};
export type CompetitionSumAggregateInputType = {
    engineModifier?: true;
    suspensionModifier?: true;
};
export type CompetitionMinAggregateInputType = {
    id?: true;
    slug?: true;
    shortName?: true;
    title?: true;
    description?: true;
    city?: true;
    venue?: true;
    startsAt?: true;
    registrationStartsAt?: true;
    registrationEndsAt?: true;
    status?: true;
    engineModifier?: true;
    suspensionModifier?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type CompetitionMaxAggregateInputType = {
    id?: true;
    slug?: true;
    shortName?: true;
    title?: true;
    description?: true;
    city?: true;
    venue?: true;
    startsAt?: true;
    registrationStartsAt?: true;
    registrationEndsAt?: true;
    status?: true;
    engineModifier?: true;
    suspensionModifier?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type CompetitionCountAggregateInputType = {
    id?: true;
    slug?: true;
    shortName?: true;
    title?: true;
    description?: true;
    city?: true;
    venue?: true;
    startsAt?: true;
    registrationStartsAt?: true;
    registrationEndsAt?: true;
    status?: true;
    engineModifier?: true;
    suspensionModifier?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type CompetitionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CompetitionWhereInput;
    orderBy?: Prisma.CompetitionOrderByWithRelationInput | Prisma.CompetitionOrderByWithRelationInput[];
    cursor?: Prisma.CompetitionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CompetitionCountAggregateInputType;
    _avg?: CompetitionAvgAggregateInputType;
    _sum?: CompetitionSumAggregateInputType;
    _min?: CompetitionMinAggregateInputType;
    _max?: CompetitionMaxAggregateInputType;
};
export type GetCompetitionAggregateType<T extends CompetitionAggregateArgs> = {
    [P in keyof T & keyof AggregateCompetition]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCompetition[P]> : Prisma.GetScalarType<T[P], AggregateCompetition[P]>;
};
export type CompetitionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CompetitionWhereInput;
    orderBy?: Prisma.CompetitionOrderByWithAggregationInput | Prisma.CompetitionOrderByWithAggregationInput[];
    by: Prisma.CompetitionScalarFieldEnum[] | Prisma.CompetitionScalarFieldEnum;
    having?: Prisma.CompetitionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CompetitionCountAggregateInputType | true;
    _avg?: CompetitionAvgAggregateInputType;
    _sum?: CompetitionSumAggregateInputType;
    _min?: CompetitionMinAggregateInputType;
    _max?: CompetitionMaxAggregateInputType;
};
export type CompetitionGroupByOutputType = {
    id: string;
    slug: string;
    shortName: string;
    title: string;
    description: string | null;
    city: string;
    venue: string | null;
    startsAt: Date;
    registrationStartsAt: Date;
    registrationEndsAt: Date;
    status: $Enums.CompetitionStatus;
    engineModifier: runtime.Decimal;
    suspensionModifier: runtime.Decimal;
    createdAt: Date;
    updatedAt: Date;
    _count: CompetitionCountAggregateOutputType | null;
    _avg: CompetitionAvgAggregateOutputType | null;
    _sum: CompetitionSumAggregateOutputType | null;
    _min: CompetitionMinAggregateOutputType | null;
    _max: CompetitionMaxAggregateOutputType | null;
};
export type GetCompetitionGroupByPayload<T extends CompetitionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CompetitionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CompetitionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CompetitionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CompetitionGroupByOutputType[P]>;
}>>;
export type CompetitionWhereInput = {
    AND?: Prisma.CompetitionWhereInput | Prisma.CompetitionWhereInput[];
    OR?: Prisma.CompetitionWhereInput[];
    NOT?: Prisma.CompetitionWhereInput | Prisma.CompetitionWhereInput[];
    id?: Prisma.StringFilter<"Competition"> | string;
    slug?: Prisma.StringFilter<"Competition"> | string;
    shortName?: Prisma.StringFilter<"Competition"> | string;
    title?: Prisma.StringFilter<"Competition"> | string;
    description?: Prisma.StringNullableFilter<"Competition"> | string | null;
    city?: Prisma.StringFilter<"Competition"> | string;
    venue?: Prisma.StringNullableFilter<"Competition"> | string | null;
    startsAt?: Prisma.DateTimeFilter<"Competition"> | Date | string;
    registrationStartsAt?: Prisma.DateTimeFilter<"Competition"> | Date | string;
    registrationEndsAt?: Prisma.DateTimeFilter<"Competition"> | Date | string;
    status?: Prisma.EnumCompetitionStatusFilter<"Competition"> | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalFilter<"Competition"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalFilter<"Competition"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFilter<"Competition"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Competition"> | Date | string;
    disciplines?: Prisma.DisciplineListRelationFilter;
    classes?: Prisma.CompetitionClassListRelationFilter;
    applications?: Prisma.ApplicationListRelationFilter;
};
export type CompetitionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    shortName?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    city?: Prisma.SortOrder;
    venue?: Prisma.SortOrderInput | Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    registrationStartsAt?: Prisma.SortOrder;
    registrationEndsAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    engineModifier?: Prisma.SortOrder;
    suspensionModifier?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    disciplines?: Prisma.DisciplineOrderByRelationAggregateInput;
    classes?: Prisma.CompetitionClassOrderByRelationAggregateInput;
    applications?: Prisma.ApplicationOrderByRelationAggregateInput;
};
export type CompetitionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    slug?: string;
    AND?: Prisma.CompetitionWhereInput | Prisma.CompetitionWhereInput[];
    OR?: Prisma.CompetitionWhereInput[];
    NOT?: Prisma.CompetitionWhereInput | Prisma.CompetitionWhereInput[];
    shortName?: Prisma.StringFilter<"Competition"> | string;
    title?: Prisma.StringFilter<"Competition"> | string;
    description?: Prisma.StringNullableFilter<"Competition"> | string | null;
    city?: Prisma.StringFilter<"Competition"> | string;
    venue?: Prisma.StringNullableFilter<"Competition"> | string | null;
    startsAt?: Prisma.DateTimeFilter<"Competition"> | Date | string;
    registrationStartsAt?: Prisma.DateTimeFilter<"Competition"> | Date | string;
    registrationEndsAt?: Prisma.DateTimeFilter<"Competition"> | Date | string;
    status?: Prisma.EnumCompetitionStatusFilter<"Competition"> | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalFilter<"Competition"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalFilter<"Competition"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFilter<"Competition"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Competition"> | Date | string;
    disciplines?: Prisma.DisciplineListRelationFilter;
    classes?: Prisma.CompetitionClassListRelationFilter;
    applications?: Prisma.ApplicationListRelationFilter;
}, "id" | "slug">;
export type CompetitionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    shortName?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    city?: Prisma.SortOrder;
    venue?: Prisma.SortOrderInput | Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    registrationStartsAt?: Prisma.SortOrder;
    registrationEndsAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    engineModifier?: Prisma.SortOrder;
    suspensionModifier?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.CompetitionCountOrderByAggregateInput;
    _avg?: Prisma.CompetitionAvgOrderByAggregateInput;
    _max?: Prisma.CompetitionMaxOrderByAggregateInput;
    _min?: Prisma.CompetitionMinOrderByAggregateInput;
    _sum?: Prisma.CompetitionSumOrderByAggregateInput;
};
export type CompetitionScalarWhereWithAggregatesInput = {
    AND?: Prisma.CompetitionScalarWhereWithAggregatesInput | Prisma.CompetitionScalarWhereWithAggregatesInput[];
    OR?: Prisma.CompetitionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CompetitionScalarWhereWithAggregatesInput | Prisma.CompetitionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Competition"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"Competition"> | string;
    shortName?: Prisma.StringWithAggregatesFilter<"Competition"> | string;
    title?: Prisma.StringWithAggregatesFilter<"Competition"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Competition"> | string | null;
    city?: Prisma.StringWithAggregatesFilter<"Competition"> | string;
    venue?: Prisma.StringNullableWithAggregatesFilter<"Competition"> | string | null;
    startsAt?: Prisma.DateTimeWithAggregatesFilter<"Competition"> | Date | string;
    registrationStartsAt?: Prisma.DateTimeWithAggregatesFilter<"Competition"> | Date | string;
    registrationEndsAt?: Prisma.DateTimeWithAggregatesFilter<"Competition"> | Date | string;
    status?: Prisma.EnumCompetitionStatusWithAggregatesFilter<"Competition"> | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalWithAggregatesFilter<"Competition"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalWithAggregatesFilter<"Competition"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Competition"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Competition"> | Date | string;
};
export type CompetitionCreateInput = {
    id?: string;
    slug: string;
    shortName: string;
    title: string;
    description?: string | null;
    city: string;
    venue?: string | null;
    startsAt: Date | string;
    registrationStartsAt: Date | string;
    registrationEndsAt: Date | string;
    status?: $Enums.CompetitionStatus;
    engineModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    disciplines?: Prisma.DisciplineCreateNestedManyWithoutCompetitionInput;
    classes?: Prisma.CompetitionClassCreateNestedManyWithoutCompetitionInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutCompetitionInput;
};
export type CompetitionUncheckedCreateInput = {
    id?: string;
    slug: string;
    shortName: string;
    title: string;
    description?: string | null;
    city: string;
    venue?: string | null;
    startsAt: Date | string;
    registrationStartsAt: Date | string;
    registrationEndsAt: Date | string;
    status?: $Enums.CompetitionStatus;
    engineModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    disciplines?: Prisma.DisciplineUncheckedCreateNestedManyWithoutCompetitionInput;
    classes?: Prisma.CompetitionClassUncheckedCreateNestedManyWithoutCompetitionInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutCompetitionInput;
};
export type CompetitionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    shortName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.StringFieldUpdateOperationsInput | string;
    venue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationStartsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationEndsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumCompetitionStatusFieldUpdateOperationsInput | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    disciplines?: Prisma.DisciplineUpdateManyWithoutCompetitionNestedInput;
    classes?: Prisma.CompetitionClassUpdateManyWithoutCompetitionNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutCompetitionNestedInput;
};
export type CompetitionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    shortName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.StringFieldUpdateOperationsInput | string;
    venue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationStartsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationEndsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumCompetitionStatusFieldUpdateOperationsInput | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    disciplines?: Prisma.DisciplineUncheckedUpdateManyWithoutCompetitionNestedInput;
    classes?: Prisma.CompetitionClassUncheckedUpdateManyWithoutCompetitionNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutCompetitionNestedInput;
};
export type CompetitionCreateManyInput = {
    id?: string;
    slug: string;
    shortName: string;
    title: string;
    description?: string | null;
    city: string;
    venue?: string | null;
    startsAt: Date | string;
    registrationStartsAt: Date | string;
    registrationEndsAt: Date | string;
    status?: $Enums.CompetitionStatus;
    engineModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CompetitionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    shortName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.StringFieldUpdateOperationsInput | string;
    venue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationStartsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationEndsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumCompetitionStatusFieldUpdateOperationsInput | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CompetitionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    shortName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.StringFieldUpdateOperationsInput | string;
    venue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationStartsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationEndsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumCompetitionStatusFieldUpdateOperationsInput | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CompetitionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    shortName?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    city?: Prisma.SortOrder;
    venue?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    registrationStartsAt?: Prisma.SortOrder;
    registrationEndsAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    engineModifier?: Prisma.SortOrder;
    suspensionModifier?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CompetitionAvgOrderByAggregateInput = {
    engineModifier?: Prisma.SortOrder;
    suspensionModifier?: Prisma.SortOrder;
};
export type CompetitionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    shortName?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    city?: Prisma.SortOrder;
    venue?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    registrationStartsAt?: Prisma.SortOrder;
    registrationEndsAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    engineModifier?: Prisma.SortOrder;
    suspensionModifier?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CompetitionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    shortName?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    city?: Prisma.SortOrder;
    venue?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    registrationStartsAt?: Prisma.SortOrder;
    registrationEndsAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    engineModifier?: Prisma.SortOrder;
    suspensionModifier?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CompetitionSumOrderByAggregateInput = {
    engineModifier?: Prisma.SortOrder;
    suspensionModifier?: Prisma.SortOrder;
};
export type CompetitionScalarRelationFilter = {
    is?: Prisma.CompetitionWhereInput;
    isNot?: Prisma.CompetitionWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type EnumCompetitionStatusFieldUpdateOperationsInput = {
    set?: $Enums.CompetitionStatus;
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type CompetitionCreateNestedOneWithoutDisciplinesInput = {
    create?: Prisma.XOR<Prisma.CompetitionCreateWithoutDisciplinesInput, Prisma.CompetitionUncheckedCreateWithoutDisciplinesInput>;
    connectOrCreate?: Prisma.CompetitionCreateOrConnectWithoutDisciplinesInput;
    connect?: Prisma.CompetitionWhereUniqueInput;
};
export type CompetitionUpdateOneRequiredWithoutDisciplinesNestedInput = {
    create?: Prisma.XOR<Prisma.CompetitionCreateWithoutDisciplinesInput, Prisma.CompetitionUncheckedCreateWithoutDisciplinesInput>;
    connectOrCreate?: Prisma.CompetitionCreateOrConnectWithoutDisciplinesInput;
    upsert?: Prisma.CompetitionUpsertWithoutDisciplinesInput;
    connect?: Prisma.CompetitionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CompetitionUpdateToOneWithWhereWithoutDisciplinesInput, Prisma.CompetitionUpdateWithoutDisciplinesInput>, Prisma.CompetitionUncheckedUpdateWithoutDisciplinesInput>;
};
export type CompetitionCreateNestedOneWithoutClassesInput = {
    create?: Prisma.XOR<Prisma.CompetitionCreateWithoutClassesInput, Prisma.CompetitionUncheckedCreateWithoutClassesInput>;
    connectOrCreate?: Prisma.CompetitionCreateOrConnectWithoutClassesInput;
    connect?: Prisma.CompetitionWhereUniqueInput;
};
export type CompetitionUpdateOneRequiredWithoutClassesNestedInput = {
    create?: Prisma.XOR<Prisma.CompetitionCreateWithoutClassesInput, Prisma.CompetitionUncheckedCreateWithoutClassesInput>;
    connectOrCreate?: Prisma.CompetitionCreateOrConnectWithoutClassesInput;
    upsert?: Prisma.CompetitionUpsertWithoutClassesInput;
    connect?: Prisma.CompetitionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CompetitionUpdateToOneWithWhereWithoutClassesInput, Prisma.CompetitionUpdateWithoutClassesInput>, Prisma.CompetitionUncheckedUpdateWithoutClassesInput>;
};
export type CompetitionCreateNestedOneWithoutApplicationsInput = {
    create?: Prisma.XOR<Prisma.CompetitionCreateWithoutApplicationsInput, Prisma.CompetitionUncheckedCreateWithoutApplicationsInput>;
    connectOrCreate?: Prisma.CompetitionCreateOrConnectWithoutApplicationsInput;
    connect?: Prisma.CompetitionWhereUniqueInput;
};
export type CompetitionUpdateOneRequiredWithoutApplicationsNestedInput = {
    create?: Prisma.XOR<Prisma.CompetitionCreateWithoutApplicationsInput, Prisma.CompetitionUncheckedCreateWithoutApplicationsInput>;
    connectOrCreate?: Prisma.CompetitionCreateOrConnectWithoutApplicationsInput;
    upsert?: Prisma.CompetitionUpsertWithoutApplicationsInput;
    connect?: Prisma.CompetitionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CompetitionUpdateToOneWithWhereWithoutApplicationsInput, Prisma.CompetitionUpdateWithoutApplicationsInput>, Prisma.CompetitionUncheckedUpdateWithoutApplicationsInput>;
};
export type CompetitionCreateWithoutDisciplinesInput = {
    id?: string;
    slug: string;
    shortName: string;
    title: string;
    description?: string | null;
    city: string;
    venue?: string | null;
    startsAt: Date | string;
    registrationStartsAt: Date | string;
    registrationEndsAt: Date | string;
    status?: $Enums.CompetitionStatus;
    engineModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    classes?: Prisma.CompetitionClassCreateNestedManyWithoutCompetitionInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutCompetitionInput;
};
export type CompetitionUncheckedCreateWithoutDisciplinesInput = {
    id?: string;
    slug: string;
    shortName: string;
    title: string;
    description?: string | null;
    city: string;
    venue?: string | null;
    startsAt: Date | string;
    registrationStartsAt: Date | string;
    registrationEndsAt: Date | string;
    status?: $Enums.CompetitionStatus;
    engineModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    classes?: Prisma.CompetitionClassUncheckedCreateNestedManyWithoutCompetitionInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutCompetitionInput;
};
export type CompetitionCreateOrConnectWithoutDisciplinesInput = {
    where: Prisma.CompetitionWhereUniqueInput;
    create: Prisma.XOR<Prisma.CompetitionCreateWithoutDisciplinesInput, Prisma.CompetitionUncheckedCreateWithoutDisciplinesInput>;
};
export type CompetitionUpsertWithoutDisciplinesInput = {
    update: Prisma.XOR<Prisma.CompetitionUpdateWithoutDisciplinesInput, Prisma.CompetitionUncheckedUpdateWithoutDisciplinesInput>;
    create: Prisma.XOR<Prisma.CompetitionCreateWithoutDisciplinesInput, Prisma.CompetitionUncheckedCreateWithoutDisciplinesInput>;
    where?: Prisma.CompetitionWhereInput;
};
export type CompetitionUpdateToOneWithWhereWithoutDisciplinesInput = {
    where?: Prisma.CompetitionWhereInput;
    data: Prisma.XOR<Prisma.CompetitionUpdateWithoutDisciplinesInput, Prisma.CompetitionUncheckedUpdateWithoutDisciplinesInput>;
};
export type CompetitionUpdateWithoutDisciplinesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    shortName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.StringFieldUpdateOperationsInput | string;
    venue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationStartsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationEndsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumCompetitionStatusFieldUpdateOperationsInput | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    classes?: Prisma.CompetitionClassUpdateManyWithoutCompetitionNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutCompetitionNestedInput;
};
export type CompetitionUncheckedUpdateWithoutDisciplinesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    shortName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.StringFieldUpdateOperationsInput | string;
    venue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationStartsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationEndsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumCompetitionStatusFieldUpdateOperationsInput | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    classes?: Prisma.CompetitionClassUncheckedUpdateManyWithoutCompetitionNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutCompetitionNestedInput;
};
export type CompetitionCreateWithoutClassesInput = {
    id?: string;
    slug: string;
    shortName: string;
    title: string;
    description?: string | null;
    city: string;
    venue?: string | null;
    startsAt: Date | string;
    registrationStartsAt: Date | string;
    registrationEndsAt: Date | string;
    status?: $Enums.CompetitionStatus;
    engineModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    disciplines?: Prisma.DisciplineCreateNestedManyWithoutCompetitionInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutCompetitionInput;
};
export type CompetitionUncheckedCreateWithoutClassesInput = {
    id?: string;
    slug: string;
    shortName: string;
    title: string;
    description?: string | null;
    city: string;
    venue?: string | null;
    startsAt: Date | string;
    registrationStartsAt: Date | string;
    registrationEndsAt: Date | string;
    status?: $Enums.CompetitionStatus;
    engineModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    disciplines?: Prisma.DisciplineUncheckedCreateNestedManyWithoutCompetitionInput;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutCompetitionInput;
};
export type CompetitionCreateOrConnectWithoutClassesInput = {
    where: Prisma.CompetitionWhereUniqueInput;
    create: Prisma.XOR<Prisma.CompetitionCreateWithoutClassesInput, Prisma.CompetitionUncheckedCreateWithoutClassesInput>;
};
export type CompetitionUpsertWithoutClassesInput = {
    update: Prisma.XOR<Prisma.CompetitionUpdateWithoutClassesInput, Prisma.CompetitionUncheckedUpdateWithoutClassesInput>;
    create: Prisma.XOR<Prisma.CompetitionCreateWithoutClassesInput, Prisma.CompetitionUncheckedCreateWithoutClassesInput>;
    where?: Prisma.CompetitionWhereInput;
};
export type CompetitionUpdateToOneWithWhereWithoutClassesInput = {
    where?: Prisma.CompetitionWhereInput;
    data: Prisma.XOR<Prisma.CompetitionUpdateWithoutClassesInput, Prisma.CompetitionUncheckedUpdateWithoutClassesInput>;
};
export type CompetitionUpdateWithoutClassesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    shortName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.StringFieldUpdateOperationsInput | string;
    venue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationStartsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationEndsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumCompetitionStatusFieldUpdateOperationsInput | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    disciplines?: Prisma.DisciplineUpdateManyWithoutCompetitionNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutCompetitionNestedInput;
};
export type CompetitionUncheckedUpdateWithoutClassesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    shortName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.StringFieldUpdateOperationsInput | string;
    venue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationStartsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationEndsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumCompetitionStatusFieldUpdateOperationsInput | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    disciplines?: Prisma.DisciplineUncheckedUpdateManyWithoutCompetitionNestedInput;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutCompetitionNestedInput;
};
export type CompetitionCreateWithoutApplicationsInput = {
    id?: string;
    slug: string;
    shortName: string;
    title: string;
    description?: string | null;
    city: string;
    venue?: string | null;
    startsAt: Date | string;
    registrationStartsAt: Date | string;
    registrationEndsAt: Date | string;
    status?: $Enums.CompetitionStatus;
    engineModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    disciplines?: Prisma.DisciplineCreateNestedManyWithoutCompetitionInput;
    classes?: Prisma.CompetitionClassCreateNestedManyWithoutCompetitionInput;
};
export type CompetitionUncheckedCreateWithoutApplicationsInput = {
    id?: string;
    slug: string;
    shortName: string;
    title: string;
    description?: string | null;
    city: string;
    venue?: string | null;
    startsAt: Date | string;
    registrationStartsAt: Date | string;
    registrationEndsAt: Date | string;
    status?: $Enums.CompetitionStatus;
    engineModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    disciplines?: Prisma.DisciplineUncheckedCreateNestedManyWithoutCompetitionInput;
    classes?: Prisma.CompetitionClassUncheckedCreateNestedManyWithoutCompetitionInput;
};
export type CompetitionCreateOrConnectWithoutApplicationsInput = {
    where: Prisma.CompetitionWhereUniqueInput;
    create: Prisma.XOR<Prisma.CompetitionCreateWithoutApplicationsInput, Prisma.CompetitionUncheckedCreateWithoutApplicationsInput>;
};
export type CompetitionUpsertWithoutApplicationsInput = {
    update: Prisma.XOR<Prisma.CompetitionUpdateWithoutApplicationsInput, Prisma.CompetitionUncheckedUpdateWithoutApplicationsInput>;
    create: Prisma.XOR<Prisma.CompetitionCreateWithoutApplicationsInput, Prisma.CompetitionUncheckedCreateWithoutApplicationsInput>;
    where?: Prisma.CompetitionWhereInput;
};
export type CompetitionUpdateToOneWithWhereWithoutApplicationsInput = {
    where?: Prisma.CompetitionWhereInput;
    data: Prisma.XOR<Prisma.CompetitionUpdateWithoutApplicationsInput, Prisma.CompetitionUncheckedUpdateWithoutApplicationsInput>;
};
export type CompetitionUpdateWithoutApplicationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    shortName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.StringFieldUpdateOperationsInput | string;
    venue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationStartsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationEndsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumCompetitionStatusFieldUpdateOperationsInput | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    disciplines?: Prisma.DisciplineUpdateManyWithoutCompetitionNestedInput;
    classes?: Prisma.CompetitionClassUpdateManyWithoutCompetitionNestedInput;
};
export type CompetitionUncheckedUpdateWithoutApplicationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    shortName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    city?: Prisma.StringFieldUpdateOperationsInput | string;
    venue?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationStartsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    registrationEndsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumCompetitionStatusFieldUpdateOperationsInput | $Enums.CompetitionStatus;
    engineModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    suspensionModifier?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    disciplines?: Prisma.DisciplineUncheckedUpdateManyWithoutCompetitionNestedInput;
    classes?: Prisma.CompetitionClassUncheckedUpdateManyWithoutCompetitionNestedInput;
};
export type CompetitionCountOutputType = {
    disciplines: number;
    classes: number;
    applications: number;
};
export type CompetitionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    disciplines?: boolean | CompetitionCountOutputTypeCountDisciplinesArgs;
    classes?: boolean | CompetitionCountOutputTypeCountClassesArgs;
    applications?: boolean | CompetitionCountOutputTypeCountApplicationsArgs;
};
export type CompetitionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionCountOutputTypeSelect<ExtArgs> | null;
};
export type CompetitionCountOutputTypeCountDisciplinesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DisciplineWhereInput;
};
export type CompetitionCountOutputTypeCountClassesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CompetitionClassWhereInput;
};
export type CompetitionCountOutputTypeCountApplicationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ApplicationWhereInput;
};
export type CompetitionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    slug?: boolean;
    shortName?: boolean;
    title?: boolean;
    description?: boolean;
    city?: boolean;
    venue?: boolean;
    startsAt?: boolean;
    registrationStartsAt?: boolean;
    registrationEndsAt?: boolean;
    status?: boolean;
    engineModifier?: boolean;
    suspensionModifier?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    disciplines?: boolean | Prisma.Competition$disciplinesArgs<ExtArgs>;
    classes?: boolean | Prisma.Competition$classesArgs<ExtArgs>;
    applications?: boolean | Prisma.Competition$applicationsArgs<ExtArgs>;
    _count?: boolean | Prisma.CompetitionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["competition"]>;
export type CompetitionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    slug?: boolean;
    shortName?: boolean;
    title?: boolean;
    description?: boolean;
    city?: boolean;
    venue?: boolean;
    startsAt?: boolean;
    registrationStartsAt?: boolean;
    registrationEndsAt?: boolean;
    status?: boolean;
    engineModifier?: boolean;
    suspensionModifier?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["competition"]>;
export type CompetitionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    slug?: boolean;
    shortName?: boolean;
    title?: boolean;
    description?: boolean;
    city?: boolean;
    venue?: boolean;
    startsAt?: boolean;
    registrationStartsAt?: boolean;
    registrationEndsAt?: boolean;
    status?: boolean;
    engineModifier?: boolean;
    suspensionModifier?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["competition"]>;
export type CompetitionSelectScalar = {
    id?: boolean;
    slug?: boolean;
    shortName?: boolean;
    title?: boolean;
    description?: boolean;
    city?: boolean;
    venue?: boolean;
    startsAt?: boolean;
    registrationStartsAt?: boolean;
    registrationEndsAt?: boolean;
    status?: boolean;
    engineModifier?: boolean;
    suspensionModifier?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type CompetitionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "slug" | "shortName" | "title" | "description" | "city" | "venue" | "startsAt" | "registrationStartsAt" | "registrationEndsAt" | "status" | "engineModifier" | "suspensionModifier" | "createdAt" | "updatedAt", ExtArgs["result"]["competition"]>;
export type CompetitionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    disciplines?: boolean | Prisma.Competition$disciplinesArgs<ExtArgs>;
    classes?: boolean | Prisma.Competition$classesArgs<ExtArgs>;
    applications?: boolean | Prisma.Competition$applicationsArgs<ExtArgs>;
    _count?: boolean | Prisma.CompetitionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CompetitionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type CompetitionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $CompetitionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Competition";
    objects: {
        disciplines: Prisma.$DisciplinePayload<ExtArgs>[];
        classes: Prisma.$CompetitionClassPayload<ExtArgs>[];
        applications: Prisma.$ApplicationPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        slug: string;
        shortName: string;
        title: string;
        description: string | null;
        city: string;
        venue: string | null;
        startsAt: Date;
        registrationStartsAt: Date;
        registrationEndsAt: Date;
        status: $Enums.CompetitionStatus;
        engineModifier: runtime.Decimal;
        suspensionModifier: runtime.Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["competition"]>;
    composites: {};
};
export type CompetitionGetPayload<S extends boolean | null | undefined | CompetitionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CompetitionPayload, S>;
export type CompetitionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CompetitionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CompetitionCountAggregateInputType | true;
};
export interface CompetitionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Competition'];
        meta: {
            name: 'Competition';
        };
    };
    findUnique<T extends CompetitionFindUniqueArgs>(args: Prisma.SelectSubset<T, CompetitionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CompetitionClient<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CompetitionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CompetitionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CompetitionClient<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CompetitionFindFirstArgs>(args?: Prisma.SelectSubset<T, CompetitionFindFirstArgs<ExtArgs>>): Prisma.Prisma__CompetitionClient<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CompetitionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CompetitionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CompetitionClient<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CompetitionFindManyArgs>(args?: Prisma.SelectSubset<T, CompetitionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CompetitionCreateArgs>(args: Prisma.SelectSubset<T, CompetitionCreateArgs<ExtArgs>>): Prisma.Prisma__CompetitionClient<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CompetitionCreateManyArgs>(args?: Prisma.SelectSubset<T, CompetitionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CompetitionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CompetitionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CompetitionDeleteArgs>(args: Prisma.SelectSubset<T, CompetitionDeleteArgs<ExtArgs>>): Prisma.Prisma__CompetitionClient<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CompetitionUpdateArgs>(args: Prisma.SelectSubset<T, CompetitionUpdateArgs<ExtArgs>>): Prisma.Prisma__CompetitionClient<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CompetitionDeleteManyArgs>(args?: Prisma.SelectSubset<T, CompetitionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CompetitionUpdateManyArgs>(args: Prisma.SelectSubset<T, CompetitionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CompetitionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CompetitionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CompetitionUpsertArgs>(args: Prisma.SelectSubset<T, CompetitionUpsertArgs<ExtArgs>>): Prisma.Prisma__CompetitionClient<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CompetitionCountArgs>(args?: Prisma.Subset<T, CompetitionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CompetitionCountAggregateOutputType> : number>;
    aggregate<T extends CompetitionAggregateArgs>(args: Prisma.Subset<T, CompetitionAggregateArgs>): Prisma.PrismaPromise<GetCompetitionAggregateType<T>>;
    groupBy<T extends CompetitionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CompetitionGroupByArgs['orderBy'];
    } : {
        orderBy?: CompetitionGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CompetitionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCompetitionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CompetitionFieldRefs;
}
export interface Prisma__CompetitionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    disciplines<T extends Prisma.Competition$disciplinesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Competition$disciplinesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DisciplinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    classes<T extends Prisma.Competition$classesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Competition$classesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    applications<T extends Prisma.Competition$applicationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Competition$applicationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CompetitionFieldRefs {
    readonly id: Prisma.FieldRef<"Competition", 'String'>;
    readonly slug: Prisma.FieldRef<"Competition", 'String'>;
    readonly shortName: Prisma.FieldRef<"Competition", 'String'>;
    readonly title: Prisma.FieldRef<"Competition", 'String'>;
    readonly description: Prisma.FieldRef<"Competition", 'String'>;
    readonly city: Prisma.FieldRef<"Competition", 'String'>;
    readonly venue: Prisma.FieldRef<"Competition", 'String'>;
    readonly startsAt: Prisma.FieldRef<"Competition", 'DateTime'>;
    readonly registrationStartsAt: Prisma.FieldRef<"Competition", 'DateTime'>;
    readonly registrationEndsAt: Prisma.FieldRef<"Competition", 'DateTime'>;
    readonly status: Prisma.FieldRef<"Competition", 'CompetitionStatus'>;
    readonly engineModifier: Prisma.FieldRef<"Competition", 'Decimal'>;
    readonly suspensionModifier: Prisma.FieldRef<"Competition", 'Decimal'>;
    readonly createdAt: Prisma.FieldRef<"Competition", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Competition", 'DateTime'>;
}
export type CompetitionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionOmit<ExtArgs> | null;
    include?: Prisma.CompetitionInclude<ExtArgs> | null;
    where: Prisma.CompetitionWhereUniqueInput;
};
export type CompetitionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionOmit<ExtArgs> | null;
    include?: Prisma.CompetitionInclude<ExtArgs> | null;
    where: Prisma.CompetitionWhereUniqueInput;
};
export type CompetitionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionOmit<ExtArgs> | null;
    include?: Prisma.CompetitionInclude<ExtArgs> | null;
    where?: Prisma.CompetitionWhereInput;
    orderBy?: Prisma.CompetitionOrderByWithRelationInput | Prisma.CompetitionOrderByWithRelationInput[];
    cursor?: Prisma.CompetitionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CompetitionScalarFieldEnum | Prisma.CompetitionScalarFieldEnum[];
};
export type CompetitionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionOmit<ExtArgs> | null;
    include?: Prisma.CompetitionInclude<ExtArgs> | null;
    where?: Prisma.CompetitionWhereInput;
    orderBy?: Prisma.CompetitionOrderByWithRelationInput | Prisma.CompetitionOrderByWithRelationInput[];
    cursor?: Prisma.CompetitionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CompetitionScalarFieldEnum | Prisma.CompetitionScalarFieldEnum[];
};
export type CompetitionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionOmit<ExtArgs> | null;
    include?: Prisma.CompetitionInclude<ExtArgs> | null;
    where?: Prisma.CompetitionWhereInput;
    orderBy?: Prisma.CompetitionOrderByWithRelationInput | Prisma.CompetitionOrderByWithRelationInput[];
    cursor?: Prisma.CompetitionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CompetitionScalarFieldEnum | Prisma.CompetitionScalarFieldEnum[];
};
export type CompetitionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionOmit<ExtArgs> | null;
    include?: Prisma.CompetitionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CompetitionCreateInput, Prisma.CompetitionUncheckedCreateInput>;
};
export type CompetitionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CompetitionCreateManyInput | Prisma.CompetitionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CompetitionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CompetitionOmit<ExtArgs> | null;
    data: Prisma.CompetitionCreateManyInput | Prisma.CompetitionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CompetitionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionOmit<ExtArgs> | null;
    include?: Prisma.CompetitionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CompetitionUpdateInput, Prisma.CompetitionUncheckedUpdateInput>;
    where: Prisma.CompetitionWhereUniqueInput;
};
export type CompetitionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CompetitionUpdateManyMutationInput, Prisma.CompetitionUncheckedUpdateManyInput>;
    where?: Prisma.CompetitionWhereInput;
    limit?: number;
};
export type CompetitionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CompetitionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CompetitionUpdateManyMutationInput, Prisma.CompetitionUncheckedUpdateManyInput>;
    where?: Prisma.CompetitionWhereInput;
    limit?: number;
};
export type CompetitionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionOmit<ExtArgs> | null;
    include?: Prisma.CompetitionInclude<ExtArgs> | null;
    where: Prisma.CompetitionWhereUniqueInput;
    create: Prisma.XOR<Prisma.CompetitionCreateInput, Prisma.CompetitionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CompetitionUpdateInput, Prisma.CompetitionUncheckedUpdateInput>;
};
export type CompetitionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionOmit<ExtArgs> | null;
    include?: Prisma.CompetitionInclude<ExtArgs> | null;
    where: Prisma.CompetitionWhereUniqueInput;
};
export type CompetitionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CompetitionWhereInput;
    limit?: number;
};
export type Competition$disciplinesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DisciplineSelect<ExtArgs> | null;
    omit?: Prisma.DisciplineOmit<ExtArgs> | null;
    include?: Prisma.DisciplineInclude<ExtArgs> | null;
    where?: Prisma.DisciplineWhereInput;
    orderBy?: Prisma.DisciplineOrderByWithRelationInput | Prisma.DisciplineOrderByWithRelationInput[];
    cursor?: Prisma.DisciplineWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DisciplineScalarFieldEnum | Prisma.DisciplineScalarFieldEnum[];
};
export type Competition$classesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionClassSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionClassOmit<ExtArgs> | null;
    include?: Prisma.CompetitionClassInclude<ExtArgs> | null;
    where?: Prisma.CompetitionClassWhereInput;
    orderBy?: Prisma.CompetitionClassOrderByWithRelationInput | Prisma.CompetitionClassOrderByWithRelationInput[];
    cursor?: Prisma.CompetitionClassWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CompetitionClassScalarFieldEnum | Prisma.CompetitionClassScalarFieldEnum[];
};
export type Competition$applicationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ApplicationSelect<ExtArgs> | null;
    omit?: Prisma.ApplicationOmit<ExtArgs> | null;
    include?: Prisma.ApplicationInclude<ExtArgs> | null;
    where?: Prisma.ApplicationWhereInput;
    orderBy?: Prisma.ApplicationOrderByWithRelationInput | Prisma.ApplicationOrderByWithRelationInput[];
    cursor?: Prisma.ApplicationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ApplicationScalarFieldEnum | Prisma.ApplicationScalarFieldEnum[];
};
export type CompetitionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionOmit<ExtArgs> | null;
    include?: Prisma.CompetitionInclude<ExtArgs> | null;
};
