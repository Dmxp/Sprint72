import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type CompetitionClassModel = runtime.Types.Result.DefaultSelection<Prisma.$CompetitionClassPayload>;
export type AggregateCompetitionClass = {
    _count: CompetitionClassCountAggregateOutputType | null;
    _avg: CompetitionClassAvgAggregateOutputType | null;
    _sum: CompetitionClassSumAggregateOutputType | null;
    _min: CompetitionClassMinAggregateOutputType | null;
    _max: CompetitionClassMaxAggregateOutputType | null;
};
export type CompetitionClassAvgAggregateOutputType = {
    sortOrder: number | null;
};
export type CompetitionClassSumAggregateOutputType = {
    sortOrder: number | null;
};
export type CompetitionClassMinAggregateOutputType = {
    id: string | null;
    competitionId: string | null;
    name: string | null;
    code: string | null;
    description: string | null;
    sortOrder: number | null;
};
export type CompetitionClassMaxAggregateOutputType = {
    id: string | null;
    competitionId: string | null;
    name: string | null;
    code: string | null;
    description: string | null;
    sortOrder: number | null;
};
export type CompetitionClassCountAggregateOutputType = {
    id: number;
    competitionId: number;
    name: number;
    code: number;
    description: number;
    sortOrder: number;
    _all: number;
};
export type CompetitionClassAvgAggregateInputType = {
    sortOrder?: true;
};
export type CompetitionClassSumAggregateInputType = {
    sortOrder?: true;
};
export type CompetitionClassMinAggregateInputType = {
    id?: true;
    competitionId?: true;
    name?: true;
    code?: true;
    description?: true;
    sortOrder?: true;
};
export type CompetitionClassMaxAggregateInputType = {
    id?: true;
    competitionId?: true;
    name?: true;
    code?: true;
    description?: true;
    sortOrder?: true;
};
export type CompetitionClassCountAggregateInputType = {
    id?: true;
    competitionId?: true;
    name?: true;
    code?: true;
    description?: true;
    sortOrder?: true;
    _all?: true;
};
export type CompetitionClassAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CompetitionClassWhereInput;
    orderBy?: Prisma.CompetitionClassOrderByWithRelationInput | Prisma.CompetitionClassOrderByWithRelationInput[];
    cursor?: Prisma.CompetitionClassWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CompetitionClassCountAggregateInputType;
    _avg?: CompetitionClassAvgAggregateInputType;
    _sum?: CompetitionClassSumAggregateInputType;
    _min?: CompetitionClassMinAggregateInputType;
    _max?: CompetitionClassMaxAggregateInputType;
};
export type GetCompetitionClassAggregateType<T extends CompetitionClassAggregateArgs> = {
    [P in keyof T & keyof AggregateCompetitionClass]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCompetitionClass[P]> : Prisma.GetScalarType<T[P], AggregateCompetitionClass[P]>;
};
export type CompetitionClassGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CompetitionClassWhereInput;
    orderBy?: Prisma.CompetitionClassOrderByWithAggregationInput | Prisma.CompetitionClassOrderByWithAggregationInput[];
    by: Prisma.CompetitionClassScalarFieldEnum[] | Prisma.CompetitionClassScalarFieldEnum;
    having?: Prisma.CompetitionClassScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CompetitionClassCountAggregateInputType | true;
    _avg?: CompetitionClassAvgAggregateInputType;
    _sum?: CompetitionClassSumAggregateInputType;
    _min?: CompetitionClassMinAggregateInputType;
    _max?: CompetitionClassMaxAggregateInputType;
};
export type CompetitionClassGroupByOutputType = {
    id: string;
    competitionId: string;
    name: string;
    code: string;
    description: string | null;
    sortOrder: number;
    _count: CompetitionClassCountAggregateOutputType | null;
    _avg: CompetitionClassAvgAggregateOutputType | null;
    _sum: CompetitionClassSumAggregateOutputType | null;
    _min: CompetitionClassMinAggregateOutputType | null;
    _max: CompetitionClassMaxAggregateOutputType | null;
};
export type GetCompetitionClassGroupByPayload<T extends CompetitionClassGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CompetitionClassGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CompetitionClassGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CompetitionClassGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CompetitionClassGroupByOutputType[P]>;
}>>;
export type CompetitionClassWhereInput = {
    AND?: Prisma.CompetitionClassWhereInput | Prisma.CompetitionClassWhereInput[];
    OR?: Prisma.CompetitionClassWhereInput[];
    NOT?: Prisma.CompetitionClassWhereInput | Prisma.CompetitionClassWhereInput[];
    id?: Prisma.StringFilter<"CompetitionClass"> | string;
    competitionId?: Prisma.StringFilter<"CompetitionClass"> | string;
    name?: Prisma.StringFilter<"CompetitionClass"> | string;
    code?: Prisma.StringFilter<"CompetitionClass"> | string;
    description?: Prisma.StringNullableFilter<"CompetitionClass"> | string | null;
    sortOrder?: Prisma.IntFilter<"CompetitionClass"> | number;
    competition?: Prisma.XOR<Prisma.CompetitionScalarRelationFilter, Prisma.CompetitionWhereInput>;
    applications?: Prisma.ApplicationListRelationFilter;
};
export type CompetitionClassOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    competitionId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    sortOrder?: Prisma.SortOrder;
    competition?: Prisma.CompetitionOrderByWithRelationInput;
    applications?: Prisma.ApplicationOrderByRelationAggregateInput;
};
export type CompetitionClassWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    competitionId_code?: Prisma.CompetitionClassCompetitionIdCodeCompoundUniqueInput;
    AND?: Prisma.CompetitionClassWhereInput | Prisma.CompetitionClassWhereInput[];
    OR?: Prisma.CompetitionClassWhereInput[];
    NOT?: Prisma.CompetitionClassWhereInput | Prisma.CompetitionClassWhereInput[];
    competitionId?: Prisma.StringFilter<"CompetitionClass"> | string;
    name?: Prisma.StringFilter<"CompetitionClass"> | string;
    code?: Prisma.StringFilter<"CompetitionClass"> | string;
    description?: Prisma.StringNullableFilter<"CompetitionClass"> | string | null;
    sortOrder?: Prisma.IntFilter<"CompetitionClass"> | number;
    competition?: Prisma.XOR<Prisma.CompetitionScalarRelationFilter, Prisma.CompetitionWhereInput>;
    applications?: Prisma.ApplicationListRelationFilter;
}, "id" | "competitionId_code">;
export type CompetitionClassOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    competitionId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    sortOrder?: Prisma.SortOrder;
    _count?: Prisma.CompetitionClassCountOrderByAggregateInput;
    _avg?: Prisma.CompetitionClassAvgOrderByAggregateInput;
    _max?: Prisma.CompetitionClassMaxOrderByAggregateInput;
    _min?: Prisma.CompetitionClassMinOrderByAggregateInput;
    _sum?: Prisma.CompetitionClassSumOrderByAggregateInput;
};
export type CompetitionClassScalarWhereWithAggregatesInput = {
    AND?: Prisma.CompetitionClassScalarWhereWithAggregatesInput | Prisma.CompetitionClassScalarWhereWithAggregatesInput[];
    OR?: Prisma.CompetitionClassScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CompetitionClassScalarWhereWithAggregatesInput | Prisma.CompetitionClassScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"CompetitionClass"> | string;
    competitionId?: Prisma.StringWithAggregatesFilter<"CompetitionClass"> | string;
    name?: Prisma.StringWithAggregatesFilter<"CompetitionClass"> | string;
    code?: Prisma.StringWithAggregatesFilter<"CompetitionClass"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"CompetitionClass"> | string | null;
    sortOrder?: Prisma.IntWithAggregatesFilter<"CompetitionClass"> | number;
};
export type CompetitionClassCreateInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    sortOrder?: number;
    competition: Prisma.CompetitionCreateNestedOneWithoutClassesInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutCompetitionClassInput;
};
export type CompetitionClassUncheckedCreateInput = {
    id?: string;
    competitionId: string;
    name: string;
    code: string;
    description?: string | null;
    sortOrder?: number;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutCompetitionClassInput;
};
export type CompetitionClassUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    competition?: Prisma.CompetitionUpdateOneRequiredWithoutClassesNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutCompetitionClassNestedInput;
};
export type CompetitionClassUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    competitionId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutCompetitionClassNestedInput;
};
export type CompetitionClassCreateManyInput = {
    id?: string;
    competitionId: string;
    name: string;
    code: string;
    description?: string | null;
    sortOrder?: number;
};
export type CompetitionClassUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CompetitionClassUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    competitionId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CompetitionClassListRelationFilter = {
    every?: Prisma.CompetitionClassWhereInput;
    some?: Prisma.CompetitionClassWhereInput;
    none?: Prisma.CompetitionClassWhereInput;
};
export type CompetitionClassOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CompetitionClassCompetitionIdCodeCompoundUniqueInput = {
    competitionId: string;
    code: string;
};
export type CompetitionClassCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    competitionId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    sortOrder?: Prisma.SortOrder;
};
export type CompetitionClassAvgOrderByAggregateInput = {
    sortOrder?: Prisma.SortOrder;
};
export type CompetitionClassMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    competitionId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    sortOrder?: Prisma.SortOrder;
};
export type CompetitionClassMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    competitionId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    sortOrder?: Prisma.SortOrder;
};
export type CompetitionClassSumOrderByAggregateInput = {
    sortOrder?: Prisma.SortOrder;
};
export type CompetitionClassScalarRelationFilter = {
    is?: Prisma.CompetitionClassWhereInput;
    isNot?: Prisma.CompetitionClassWhereInput;
};
export type CompetitionClassCreateNestedManyWithoutCompetitionInput = {
    create?: Prisma.XOR<Prisma.CompetitionClassCreateWithoutCompetitionInput, Prisma.CompetitionClassUncheckedCreateWithoutCompetitionInput> | Prisma.CompetitionClassCreateWithoutCompetitionInput[] | Prisma.CompetitionClassUncheckedCreateWithoutCompetitionInput[];
    connectOrCreate?: Prisma.CompetitionClassCreateOrConnectWithoutCompetitionInput | Prisma.CompetitionClassCreateOrConnectWithoutCompetitionInput[];
    createMany?: Prisma.CompetitionClassCreateManyCompetitionInputEnvelope;
    connect?: Prisma.CompetitionClassWhereUniqueInput | Prisma.CompetitionClassWhereUniqueInput[];
};
export type CompetitionClassUncheckedCreateNestedManyWithoutCompetitionInput = {
    create?: Prisma.XOR<Prisma.CompetitionClassCreateWithoutCompetitionInput, Prisma.CompetitionClassUncheckedCreateWithoutCompetitionInput> | Prisma.CompetitionClassCreateWithoutCompetitionInput[] | Prisma.CompetitionClassUncheckedCreateWithoutCompetitionInput[];
    connectOrCreate?: Prisma.CompetitionClassCreateOrConnectWithoutCompetitionInput | Prisma.CompetitionClassCreateOrConnectWithoutCompetitionInput[];
    createMany?: Prisma.CompetitionClassCreateManyCompetitionInputEnvelope;
    connect?: Prisma.CompetitionClassWhereUniqueInput | Prisma.CompetitionClassWhereUniqueInput[];
};
export type CompetitionClassUpdateManyWithoutCompetitionNestedInput = {
    create?: Prisma.XOR<Prisma.CompetitionClassCreateWithoutCompetitionInput, Prisma.CompetitionClassUncheckedCreateWithoutCompetitionInput> | Prisma.CompetitionClassCreateWithoutCompetitionInput[] | Prisma.CompetitionClassUncheckedCreateWithoutCompetitionInput[];
    connectOrCreate?: Prisma.CompetitionClassCreateOrConnectWithoutCompetitionInput | Prisma.CompetitionClassCreateOrConnectWithoutCompetitionInput[];
    upsert?: Prisma.CompetitionClassUpsertWithWhereUniqueWithoutCompetitionInput | Prisma.CompetitionClassUpsertWithWhereUniqueWithoutCompetitionInput[];
    createMany?: Prisma.CompetitionClassCreateManyCompetitionInputEnvelope;
    set?: Prisma.CompetitionClassWhereUniqueInput | Prisma.CompetitionClassWhereUniqueInput[];
    disconnect?: Prisma.CompetitionClassWhereUniqueInput | Prisma.CompetitionClassWhereUniqueInput[];
    delete?: Prisma.CompetitionClassWhereUniqueInput | Prisma.CompetitionClassWhereUniqueInput[];
    connect?: Prisma.CompetitionClassWhereUniqueInput | Prisma.CompetitionClassWhereUniqueInput[];
    update?: Prisma.CompetitionClassUpdateWithWhereUniqueWithoutCompetitionInput | Prisma.CompetitionClassUpdateWithWhereUniqueWithoutCompetitionInput[];
    updateMany?: Prisma.CompetitionClassUpdateManyWithWhereWithoutCompetitionInput | Prisma.CompetitionClassUpdateManyWithWhereWithoutCompetitionInput[];
    deleteMany?: Prisma.CompetitionClassScalarWhereInput | Prisma.CompetitionClassScalarWhereInput[];
};
export type CompetitionClassUncheckedUpdateManyWithoutCompetitionNestedInput = {
    create?: Prisma.XOR<Prisma.CompetitionClassCreateWithoutCompetitionInput, Prisma.CompetitionClassUncheckedCreateWithoutCompetitionInput> | Prisma.CompetitionClassCreateWithoutCompetitionInput[] | Prisma.CompetitionClassUncheckedCreateWithoutCompetitionInput[];
    connectOrCreate?: Prisma.CompetitionClassCreateOrConnectWithoutCompetitionInput | Prisma.CompetitionClassCreateOrConnectWithoutCompetitionInput[];
    upsert?: Prisma.CompetitionClassUpsertWithWhereUniqueWithoutCompetitionInput | Prisma.CompetitionClassUpsertWithWhereUniqueWithoutCompetitionInput[];
    createMany?: Prisma.CompetitionClassCreateManyCompetitionInputEnvelope;
    set?: Prisma.CompetitionClassWhereUniqueInput | Prisma.CompetitionClassWhereUniqueInput[];
    disconnect?: Prisma.CompetitionClassWhereUniqueInput | Prisma.CompetitionClassWhereUniqueInput[];
    delete?: Prisma.CompetitionClassWhereUniqueInput | Prisma.CompetitionClassWhereUniqueInput[];
    connect?: Prisma.CompetitionClassWhereUniqueInput | Prisma.CompetitionClassWhereUniqueInput[];
    update?: Prisma.CompetitionClassUpdateWithWhereUniqueWithoutCompetitionInput | Prisma.CompetitionClassUpdateWithWhereUniqueWithoutCompetitionInput[];
    updateMany?: Prisma.CompetitionClassUpdateManyWithWhereWithoutCompetitionInput | Prisma.CompetitionClassUpdateManyWithWhereWithoutCompetitionInput[];
    deleteMany?: Prisma.CompetitionClassScalarWhereInput | Prisma.CompetitionClassScalarWhereInput[];
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type CompetitionClassCreateNestedOneWithoutApplicationsInput = {
    create?: Prisma.XOR<Prisma.CompetitionClassCreateWithoutApplicationsInput, Prisma.CompetitionClassUncheckedCreateWithoutApplicationsInput>;
    connectOrCreate?: Prisma.CompetitionClassCreateOrConnectWithoutApplicationsInput;
    connect?: Prisma.CompetitionClassWhereUniqueInput;
};
export type CompetitionClassUpdateOneRequiredWithoutApplicationsNestedInput = {
    create?: Prisma.XOR<Prisma.CompetitionClassCreateWithoutApplicationsInput, Prisma.CompetitionClassUncheckedCreateWithoutApplicationsInput>;
    connectOrCreate?: Prisma.CompetitionClassCreateOrConnectWithoutApplicationsInput;
    upsert?: Prisma.CompetitionClassUpsertWithoutApplicationsInput;
    connect?: Prisma.CompetitionClassWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CompetitionClassUpdateToOneWithWhereWithoutApplicationsInput, Prisma.CompetitionClassUpdateWithoutApplicationsInput>, Prisma.CompetitionClassUncheckedUpdateWithoutApplicationsInput>;
};
export type CompetitionClassCreateWithoutCompetitionInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    sortOrder?: number;
    applications?: Prisma.ApplicationCreateNestedManyWithoutCompetitionClassInput;
};
export type CompetitionClassUncheckedCreateWithoutCompetitionInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    sortOrder?: number;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutCompetitionClassInput;
};
export type CompetitionClassCreateOrConnectWithoutCompetitionInput = {
    where: Prisma.CompetitionClassWhereUniqueInput;
    create: Prisma.XOR<Prisma.CompetitionClassCreateWithoutCompetitionInput, Prisma.CompetitionClassUncheckedCreateWithoutCompetitionInput>;
};
export type CompetitionClassCreateManyCompetitionInputEnvelope = {
    data: Prisma.CompetitionClassCreateManyCompetitionInput | Prisma.CompetitionClassCreateManyCompetitionInput[];
    skipDuplicates?: boolean;
};
export type CompetitionClassUpsertWithWhereUniqueWithoutCompetitionInput = {
    where: Prisma.CompetitionClassWhereUniqueInput;
    update: Prisma.XOR<Prisma.CompetitionClassUpdateWithoutCompetitionInput, Prisma.CompetitionClassUncheckedUpdateWithoutCompetitionInput>;
    create: Prisma.XOR<Prisma.CompetitionClassCreateWithoutCompetitionInput, Prisma.CompetitionClassUncheckedCreateWithoutCompetitionInput>;
};
export type CompetitionClassUpdateWithWhereUniqueWithoutCompetitionInput = {
    where: Prisma.CompetitionClassWhereUniqueInput;
    data: Prisma.XOR<Prisma.CompetitionClassUpdateWithoutCompetitionInput, Prisma.CompetitionClassUncheckedUpdateWithoutCompetitionInput>;
};
export type CompetitionClassUpdateManyWithWhereWithoutCompetitionInput = {
    where: Prisma.CompetitionClassScalarWhereInput;
    data: Prisma.XOR<Prisma.CompetitionClassUpdateManyMutationInput, Prisma.CompetitionClassUncheckedUpdateManyWithoutCompetitionInput>;
};
export type CompetitionClassScalarWhereInput = {
    AND?: Prisma.CompetitionClassScalarWhereInput | Prisma.CompetitionClassScalarWhereInput[];
    OR?: Prisma.CompetitionClassScalarWhereInput[];
    NOT?: Prisma.CompetitionClassScalarWhereInput | Prisma.CompetitionClassScalarWhereInput[];
    id?: Prisma.StringFilter<"CompetitionClass"> | string;
    competitionId?: Prisma.StringFilter<"CompetitionClass"> | string;
    name?: Prisma.StringFilter<"CompetitionClass"> | string;
    code?: Prisma.StringFilter<"CompetitionClass"> | string;
    description?: Prisma.StringNullableFilter<"CompetitionClass"> | string | null;
    sortOrder?: Prisma.IntFilter<"CompetitionClass"> | number;
};
export type CompetitionClassCreateWithoutApplicationsInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    sortOrder?: number;
    competition: Prisma.CompetitionCreateNestedOneWithoutClassesInput;
};
export type CompetitionClassUncheckedCreateWithoutApplicationsInput = {
    id?: string;
    competitionId: string;
    name: string;
    code: string;
    description?: string | null;
    sortOrder?: number;
};
export type CompetitionClassCreateOrConnectWithoutApplicationsInput = {
    where: Prisma.CompetitionClassWhereUniqueInput;
    create: Prisma.XOR<Prisma.CompetitionClassCreateWithoutApplicationsInput, Prisma.CompetitionClassUncheckedCreateWithoutApplicationsInput>;
};
export type CompetitionClassUpsertWithoutApplicationsInput = {
    update: Prisma.XOR<Prisma.CompetitionClassUpdateWithoutApplicationsInput, Prisma.CompetitionClassUncheckedUpdateWithoutApplicationsInput>;
    create: Prisma.XOR<Prisma.CompetitionClassCreateWithoutApplicationsInput, Prisma.CompetitionClassUncheckedCreateWithoutApplicationsInput>;
    where?: Prisma.CompetitionClassWhereInput;
};
export type CompetitionClassUpdateToOneWithWhereWithoutApplicationsInput = {
    where?: Prisma.CompetitionClassWhereInput;
    data: Prisma.XOR<Prisma.CompetitionClassUpdateWithoutApplicationsInput, Prisma.CompetitionClassUncheckedUpdateWithoutApplicationsInput>;
};
export type CompetitionClassUpdateWithoutApplicationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    competition?: Prisma.CompetitionUpdateOneRequiredWithoutClassesNestedInput;
};
export type CompetitionClassUncheckedUpdateWithoutApplicationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    competitionId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CompetitionClassCreateManyCompetitionInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    sortOrder?: number;
};
export type CompetitionClassUpdateWithoutCompetitionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    applications?: Prisma.ApplicationUpdateManyWithoutCompetitionClassNestedInput;
};
export type CompetitionClassUncheckedUpdateWithoutCompetitionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutCompetitionClassNestedInput;
};
export type CompetitionClassUncheckedUpdateManyWithoutCompetitionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    sortOrder?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CompetitionClassCountOutputType = {
    applications: number;
};
export type CompetitionClassCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    applications?: boolean | CompetitionClassCountOutputTypeCountApplicationsArgs;
};
export type CompetitionClassCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionClassCountOutputTypeSelect<ExtArgs> | null;
};
export type CompetitionClassCountOutputTypeCountApplicationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ApplicationWhereInput;
};
export type CompetitionClassSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    competitionId?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    sortOrder?: boolean;
    competition?: boolean | Prisma.CompetitionDefaultArgs<ExtArgs>;
    applications?: boolean | Prisma.CompetitionClass$applicationsArgs<ExtArgs>;
    _count?: boolean | Prisma.CompetitionClassCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["competitionClass"]>;
export type CompetitionClassSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    competitionId?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    sortOrder?: boolean;
    competition?: boolean | Prisma.CompetitionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["competitionClass"]>;
export type CompetitionClassSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    competitionId?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    sortOrder?: boolean;
    competition?: boolean | Prisma.CompetitionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["competitionClass"]>;
export type CompetitionClassSelectScalar = {
    id?: boolean;
    competitionId?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    sortOrder?: boolean;
};
export type CompetitionClassOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "competitionId" | "name" | "code" | "description" | "sortOrder", ExtArgs["result"]["competitionClass"]>;
export type CompetitionClassInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    competition?: boolean | Prisma.CompetitionDefaultArgs<ExtArgs>;
    applications?: boolean | Prisma.CompetitionClass$applicationsArgs<ExtArgs>;
    _count?: boolean | Prisma.CompetitionClassCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CompetitionClassIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    competition?: boolean | Prisma.CompetitionDefaultArgs<ExtArgs>;
};
export type CompetitionClassIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    competition?: boolean | Prisma.CompetitionDefaultArgs<ExtArgs>;
};
export type $CompetitionClassPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CompetitionClass";
    objects: {
        competition: Prisma.$CompetitionPayload<ExtArgs>;
        applications: Prisma.$ApplicationPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        competitionId: string;
        name: string;
        code: string;
        description: string | null;
        sortOrder: number;
    }, ExtArgs["result"]["competitionClass"]>;
    composites: {};
};
export type CompetitionClassGetPayload<S extends boolean | null | undefined | CompetitionClassDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload, S>;
export type CompetitionClassCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CompetitionClassFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CompetitionClassCountAggregateInputType | true;
};
export interface CompetitionClassDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CompetitionClass'];
        meta: {
            name: 'CompetitionClass';
        };
    };
    findUnique<T extends CompetitionClassFindUniqueArgs>(args: Prisma.SelectSubset<T, CompetitionClassFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CompetitionClassClient<runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CompetitionClassFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CompetitionClassFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CompetitionClassClient<runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CompetitionClassFindFirstArgs>(args?: Prisma.SelectSubset<T, CompetitionClassFindFirstArgs<ExtArgs>>): Prisma.Prisma__CompetitionClassClient<runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CompetitionClassFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CompetitionClassFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CompetitionClassClient<runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CompetitionClassFindManyArgs>(args?: Prisma.SelectSubset<T, CompetitionClassFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CompetitionClassCreateArgs>(args: Prisma.SelectSubset<T, CompetitionClassCreateArgs<ExtArgs>>): Prisma.Prisma__CompetitionClassClient<runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CompetitionClassCreateManyArgs>(args?: Prisma.SelectSubset<T, CompetitionClassCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CompetitionClassCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CompetitionClassCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CompetitionClassDeleteArgs>(args: Prisma.SelectSubset<T, CompetitionClassDeleteArgs<ExtArgs>>): Prisma.Prisma__CompetitionClassClient<runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CompetitionClassUpdateArgs>(args: Prisma.SelectSubset<T, CompetitionClassUpdateArgs<ExtArgs>>): Prisma.Prisma__CompetitionClassClient<runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CompetitionClassDeleteManyArgs>(args?: Prisma.SelectSubset<T, CompetitionClassDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CompetitionClassUpdateManyArgs>(args: Prisma.SelectSubset<T, CompetitionClassUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CompetitionClassUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CompetitionClassUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CompetitionClassUpsertArgs>(args: Prisma.SelectSubset<T, CompetitionClassUpsertArgs<ExtArgs>>): Prisma.Prisma__CompetitionClassClient<runtime.Types.Result.GetResult<Prisma.$CompetitionClassPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CompetitionClassCountArgs>(args?: Prisma.Subset<T, CompetitionClassCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CompetitionClassCountAggregateOutputType> : number>;
    aggregate<T extends CompetitionClassAggregateArgs>(args: Prisma.Subset<T, CompetitionClassAggregateArgs>): Prisma.PrismaPromise<GetCompetitionClassAggregateType<T>>;
    groupBy<T extends CompetitionClassGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CompetitionClassGroupByArgs['orderBy'];
    } : {
        orderBy?: CompetitionClassGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CompetitionClassGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCompetitionClassGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CompetitionClassFieldRefs;
}
export interface Prisma__CompetitionClassClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    competition<T extends Prisma.CompetitionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CompetitionDefaultArgs<ExtArgs>>): Prisma.Prisma__CompetitionClient<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    applications<T extends Prisma.CompetitionClass$applicationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CompetitionClass$applicationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CompetitionClassFieldRefs {
    readonly id: Prisma.FieldRef<"CompetitionClass", 'String'>;
    readonly competitionId: Prisma.FieldRef<"CompetitionClass", 'String'>;
    readonly name: Prisma.FieldRef<"CompetitionClass", 'String'>;
    readonly code: Prisma.FieldRef<"CompetitionClass", 'String'>;
    readonly description: Prisma.FieldRef<"CompetitionClass", 'String'>;
    readonly sortOrder: Prisma.FieldRef<"CompetitionClass", 'Int'>;
}
export type CompetitionClassFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionClassSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionClassOmit<ExtArgs> | null;
    include?: Prisma.CompetitionClassInclude<ExtArgs> | null;
    where: Prisma.CompetitionClassWhereUniqueInput;
};
export type CompetitionClassFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionClassSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionClassOmit<ExtArgs> | null;
    include?: Prisma.CompetitionClassInclude<ExtArgs> | null;
    where: Prisma.CompetitionClassWhereUniqueInput;
};
export type CompetitionClassFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CompetitionClassFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CompetitionClassFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CompetitionClassCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionClassSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionClassOmit<ExtArgs> | null;
    include?: Prisma.CompetitionClassInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CompetitionClassCreateInput, Prisma.CompetitionClassUncheckedCreateInput>;
};
export type CompetitionClassCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CompetitionClassCreateManyInput | Prisma.CompetitionClassCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CompetitionClassCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionClassSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CompetitionClassOmit<ExtArgs> | null;
    data: Prisma.CompetitionClassCreateManyInput | Prisma.CompetitionClassCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.CompetitionClassIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type CompetitionClassUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionClassSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionClassOmit<ExtArgs> | null;
    include?: Prisma.CompetitionClassInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CompetitionClassUpdateInput, Prisma.CompetitionClassUncheckedUpdateInput>;
    where: Prisma.CompetitionClassWhereUniqueInput;
};
export type CompetitionClassUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CompetitionClassUpdateManyMutationInput, Prisma.CompetitionClassUncheckedUpdateManyInput>;
    where?: Prisma.CompetitionClassWhereInput;
    limit?: number;
};
export type CompetitionClassUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionClassSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CompetitionClassOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CompetitionClassUpdateManyMutationInput, Prisma.CompetitionClassUncheckedUpdateManyInput>;
    where?: Prisma.CompetitionClassWhereInput;
    limit?: number;
    include?: Prisma.CompetitionClassIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type CompetitionClassUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionClassSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionClassOmit<ExtArgs> | null;
    include?: Prisma.CompetitionClassInclude<ExtArgs> | null;
    where: Prisma.CompetitionClassWhereUniqueInput;
    create: Prisma.XOR<Prisma.CompetitionClassCreateInput, Prisma.CompetitionClassUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CompetitionClassUpdateInput, Prisma.CompetitionClassUncheckedUpdateInput>;
};
export type CompetitionClassDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionClassSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionClassOmit<ExtArgs> | null;
    include?: Prisma.CompetitionClassInclude<ExtArgs> | null;
    where: Prisma.CompetitionClassWhereUniqueInput;
};
export type CompetitionClassDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CompetitionClassWhereInput;
    limit?: number;
};
export type CompetitionClass$applicationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CompetitionClassDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompetitionClassSelect<ExtArgs> | null;
    omit?: Prisma.CompetitionClassOmit<ExtArgs> | null;
    include?: Prisma.CompetitionClassInclude<ExtArgs> | null;
};
