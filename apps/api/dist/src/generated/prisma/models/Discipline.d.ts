import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type DisciplineModel = runtime.Types.Result.DefaultSelection<Prisma.$DisciplinePayload>;
export type AggregateDiscipline = {
    _count: DisciplineCountAggregateOutputType | null;
    _min: DisciplineMinAggregateOutputType | null;
    _max: DisciplineMaxAggregateOutputType | null;
};
export type DisciplineMinAggregateOutputType = {
    id: string | null;
    competitionId: string | null;
    name: string | null;
    slug: string | null;
};
export type DisciplineMaxAggregateOutputType = {
    id: string | null;
    competitionId: string | null;
    name: string | null;
    slug: string | null;
};
export type DisciplineCountAggregateOutputType = {
    id: number;
    competitionId: number;
    name: number;
    slug: number;
    _all: number;
};
export type DisciplineMinAggregateInputType = {
    id?: true;
    competitionId?: true;
    name?: true;
    slug?: true;
};
export type DisciplineMaxAggregateInputType = {
    id?: true;
    competitionId?: true;
    name?: true;
    slug?: true;
};
export type DisciplineCountAggregateInputType = {
    id?: true;
    competitionId?: true;
    name?: true;
    slug?: true;
    _all?: true;
};
export type DisciplineAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DisciplineWhereInput;
    orderBy?: Prisma.DisciplineOrderByWithRelationInput | Prisma.DisciplineOrderByWithRelationInput[];
    cursor?: Prisma.DisciplineWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | DisciplineCountAggregateInputType;
    _min?: DisciplineMinAggregateInputType;
    _max?: DisciplineMaxAggregateInputType;
};
export type GetDisciplineAggregateType<T extends DisciplineAggregateArgs> = {
    [P in keyof T & keyof AggregateDiscipline]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDiscipline[P]> : Prisma.GetScalarType<T[P], AggregateDiscipline[P]>;
};
export type DisciplineGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DisciplineWhereInput;
    orderBy?: Prisma.DisciplineOrderByWithAggregationInput | Prisma.DisciplineOrderByWithAggregationInput[];
    by: Prisma.DisciplineScalarFieldEnum[] | Prisma.DisciplineScalarFieldEnum;
    having?: Prisma.DisciplineScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DisciplineCountAggregateInputType | true;
    _min?: DisciplineMinAggregateInputType;
    _max?: DisciplineMaxAggregateInputType;
};
export type DisciplineGroupByOutputType = {
    id: string;
    competitionId: string;
    name: string;
    slug: string;
    _count: DisciplineCountAggregateOutputType | null;
    _min: DisciplineMinAggregateOutputType | null;
    _max: DisciplineMaxAggregateOutputType | null;
};
export type GetDisciplineGroupByPayload<T extends DisciplineGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DisciplineGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DisciplineGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DisciplineGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DisciplineGroupByOutputType[P]>;
}>>;
export type DisciplineWhereInput = {
    AND?: Prisma.DisciplineWhereInput | Prisma.DisciplineWhereInput[];
    OR?: Prisma.DisciplineWhereInput[];
    NOT?: Prisma.DisciplineWhereInput | Prisma.DisciplineWhereInput[];
    id?: Prisma.StringFilter<"Discipline"> | string;
    competitionId?: Prisma.StringFilter<"Discipline"> | string;
    name?: Prisma.StringFilter<"Discipline"> | string;
    slug?: Prisma.StringFilter<"Discipline"> | string;
    competition?: Prisma.XOR<Prisma.CompetitionScalarRelationFilter, Prisma.CompetitionWhereInput>;
    applications?: Prisma.ApplicationListRelationFilter;
};
export type DisciplineOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    competitionId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    competition?: Prisma.CompetitionOrderByWithRelationInput;
    applications?: Prisma.ApplicationOrderByRelationAggregateInput;
};
export type DisciplineWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    competitionId_slug?: Prisma.DisciplineCompetitionIdSlugCompoundUniqueInput;
    AND?: Prisma.DisciplineWhereInput | Prisma.DisciplineWhereInput[];
    OR?: Prisma.DisciplineWhereInput[];
    NOT?: Prisma.DisciplineWhereInput | Prisma.DisciplineWhereInput[];
    competitionId?: Prisma.StringFilter<"Discipline"> | string;
    name?: Prisma.StringFilter<"Discipline"> | string;
    slug?: Prisma.StringFilter<"Discipline"> | string;
    competition?: Prisma.XOR<Prisma.CompetitionScalarRelationFilter, Prisma.CompetitionWhereInput>;
    applications?: Prisma.ApplicationListRelationFilter;
}, "id" | "competitionId_slug">;
export type DisciplineOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    competitionId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    _count?: Prisma.DisciplineCountOrderByAggregateInput;
    _max?: Prisma.DisciplineMaxOrderByAggregateInput;
    _min?: Prisma.DisciplineMinOrderByAggregateInput;
};
export type DisciplineScalarWhereWithAggregatesInput = {
    AND?: Prisma.DisciplineScalarWhereWithAggregatesInput | Prisma.DisciplineScalarWhereWithAggregatesInput[];
    OR?: Prisma.DisciplineScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DisciplineScalarWhereWithAggregatesInput | Prisma.DisciplineScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Discipline"> | string;
    competitionId?: Prisma.StringWithAggregatesFilter<"Discipline"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Discipline"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"Discipline"> | string;
};
export type DisciplineCreateInput = {
    id?: string;
    name: string;
    slug: string;
    competition: Prisma.CompetitionCreateNestedOneWithoutDisciplinesInput;
    applications?: Prisma.ApplicationCreateNestedManyWithoutDisciplineInput;
};
export type DisciplineUncheckedCreateInput = {
    id?: string;
    competitionId: string;
    name: string;
    slug: string;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutDisciplineInput;
};
export type DisciplineUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    competition?: Prisma.CompetitionUpdateOneRequiredWithoutDisciplinesNestedInput;
    applications?: Prisma.ApplicationUpdateManyWithoutDisciplineNestedInput;
};
export type DisciplineUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    competitionId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutDisciplineNestedInput;
};
export type DisciplineCreateManyInput = {
    id?: string;
    competitionId: string;
    name: string;
    slug: string;
};
export type DisciplineUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type DisciplineUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    competitionId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type DisciplineListRelationFilter = {
    every?: Prisma.DisciplineWhereInput;
    some?: Prisma.DisciplineWhereInput;
    none?: Prisma.DisciplineWhereInput;
};
export type DisciplineOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DisciplineCompetitionIdSlugCompoundUniqueInput = {
    competitionId: string;
    slug: string;
};
export type DisciplineCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    competitionId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type DisciplineMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    competitionId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type DisciplineMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    competitionId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type DisciplineScalarRelationFilter = {
    is?: Prisma.DisciplineWhereInput;
    isNot?: Prisma.DisciplineWhereInput;
};
export type DisciplineCreateNestedManyWithoutCompetitionInput = {
    create?: Prisma.XOR<Prisma.DisciplineCreateWithoutCompetitionInput, Prisma.DisciplineUncheckedCreateWithoutCompetitionInput> | Prisma.DisciplineCreateWithoutCompetitionInput[] | Prisma.DisciplineUncheckedCreateWithoutCompetitionInput[];
    connectOrCreate?: Prisma.DisciplineCreateOrConnectWithoutCompetitionInput | Prisma.DisciplineCreateOrConnectWithoutCompetitionInput[];
    createMany?: Prisma.DisciplineCreateManyCompetitionInputEnvelope;
    connect?: Prisma.DisciplineWhereUniqueInput | Prisma.DisciplineWhereUniqueInput[];
};
export type DisciplineUncheckedCreateNestedManyWithoutCompetitionInput = {
    create?: Prisma.XOR<Prisma.DisciplineCreateWithoutCompetitionInput, Prisma.DisciplineUncheckedCreateWithoutCompetitionInput> | Prisma.DisciplineCreateWithoutCompetitionInput[] | Prisma.DisciplineUncheckedCreateWithoutCompetitionInput[];
    connectOrCreate?: Prisma.DisciplineCreateOrConnectWithoutCompetitionInput | Prisma.DisciplineCreateOrConnectWithoutCompetitionInput[];
    createMany?: Prisma.DisciplineCreateManyCompetitionInputEnvelope;
    connect?: Prisma.DisciplineWhereUniqueInput | Prisma.DisciplineWhereUniqueInput[];
};
export type DisciplineUpdateManyWithoutCompetitionNestedInput = {
    create?: Prisma.XOR<Prisma.DisciplineCreateWithoutCompetitionInput, Prisma.DisciplineUncheckedCreateWithoutCompetitionInput> | Prisma.DisciplineCreateWithoutCompetitionInput[] | Prisma.DisciplineUncheckedCreateWithoutCompetitionInput[];
    connectOrCreate?: Prisma.DisciplineCreateOrConnectWithoutCompetitionInput | Prisma.DisciplineCreateOrConnectWithoutCompetitionInput[];
    upsert?: Prisma.DisciplineUpsertWithWhereUniqueWithoutCompetitionInput | Prisma.DisciplineUpsertWithWhereUniqueWithoutCompetitionInput[];
    createMany?: Prisma.DisciplineCreateManyCompetitionInputEnvelope;
    set?: Prisma.DisciplineWhereUniqueInput | Prisma.DisciplineWhereUniqueInput[];
    disconnect?: Prisma.DisciplineWhereUniqueInput | Prisma.DisciplineWhereUniqueInput[];
    delete?: Prisma.DisciplineWhereUniqueInput | Prisma.DisciplineWhereUniqueInput[];
    connect?: Prisma.DisciplineWhereUniqueInput | Prisma.DisciplineWhereUniqueInput[];
    update?: Prisma.DisciplineUpdateWithWhereUniqueWithoutCompetitionInput | Prisma.DisciplineUpdateWithWhereUniqueWithoutCompetitionInput[];
    updateMany?: Prisma.DisciplineUpdateManyWithWhereWithoutCompetitionInput | Prisma.DisciplineUpdateManyWithWhereWithoutCompetitionInput[];
    deleteMany?: Prisma.DisciplineScalarWhereInput | Prisma.DisciplineScalarWhereInput[];
};
export type DisciplineUncheckedUpdateManyWithoutCompetitionNestedInput = {
    create?: Prisma.XOR<Prisma.DisciplineCreateWithoutCompetitionInput, Prisma.DisciplineUncheckedCreateWithoutCompetitionInput> | Prisma.DisciplineCreateWithoutCompetitionInput[] | Prisma.DisciplineUncheckedCreateWithoutCompetitionInput[];
    connectOrCreate?: Prisma.DisciplineCreateOrConnectWithoutCompetitionInput | Prisma.DisciplineCreateOrConnectWithoutCompetitionInput[];
    upsert?: Prisma.DisciplineUpsertWithWhereUniqueWithoutCompetitionInput | Prisma.DisciplineUpsertWithWhereUniqueWithoutCompetitionInput[];
    createMany?: Prisma.DisciplineCreateManyCompetitionInputEnvelope;
    set?: Prisma.DisciplineWhereUniqueInput | Prisma.DisciplineWhereUniqueInput[];
    disconnect?: Prisma.DisciplineWhereUniqueInput | Prisma.DisciplineWhereUniqueInput[];
    delete?: Prisma.DisciplineWhereUniqueInput | Prisma.DisciplineWhereUniqueInput[];
    connect?: Prisma.DisciplineWhereUniqueInput | Prisma.DisciplineWhereUniqueInput[];
    update?: Prisma.DisciplineUpdateWithWhereUniqueWithoutCompetitionInput | Prisma.DisciplineUpdateWithWhereUniqueWithoutCompetitionInput[];
    updateMany?: Prisma.DisciplineUpdateManyWithWhereWithoutCompetitionInput | Prisma.DisciplineUpdateManyWithWhereWithoutCompetitionInput[];
    deleteMany?: Prisma.DisciplineScalarWhereInput | Prisma.DisciplineScalarWhereInput[];
};
export type DisciplineCreateNestedOneWithoutApplicationsInput = {
    create?: Prisma.XOR<Prisma.DisciplineCreateWithoutApplicationsInput, Prisma.DisciplineUncheckedCreateWithoutApplicationsInput>;
    connectOrCreate?: Prisma.DisciplineCreateOrConnectWithoutApplicationsInput;
    connect?: Prisma.DisciplineWhereUniqueInput;
};
export type DisciplineUpdateOneRequiredWithoutApplicationsNestedInput = {
    create?: Prisma.XOR<Prisma.DisciplineCreateWithoutApplicationsInput, Prisma.DisciplineUncheckedCreateWithoutApplicationsInput>;
    connectOrCreate?: Prisma.DisciplineCreateOrConnectWithoutApplicationsInput;
    upsert?: Prisma.DisciplineUpsertWithoutApplicationsInput;
    connect?: Prisma.DisciplineWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DisciplineUpdateToOneWithWhereWithoutApplicationsInput, Prisma.DisciplineUpdateWithoutApplicationsInput>, Prisma.DisciplineUncheckedUpdateWithoutApplicationsInput>;
};
export type DisciplineCreateWithoutCompetitionInput = {
    id?: string;
    name: string;
    slug: string;
    applications?: Prisma.ApplicationCreateNestedManyWithoutDisciplineInput;
};
export type DisciplineUncheckedCreateWithoutCompetitionInput = {
    id?: string;
    name: string;
    slug: string;
    applications?: Prisma.ApplicationUncheckedCreateNestedManyWithoutDisciplineInput;
};
export type DisciplineCreateOrConnectWithoutCompetitionInput = {
    where: Prisma.DisciplineWhereUniqueInput;
    create: Prisma.XOR<Prisma.DisciplineCreateWithoutCompetitionInput, Prisma.DisciplineUncheckedCreateWithoutCompetitionInput>;
};
export type DisciplineCreateManyCompetitionInputEnvelope = {
    data: Prisma.DisciplineCreateManyCompetitionInput | Prisma.DisciplineCreateManyCompetitionInput[];
    skipDuplicates?: boolean;
};
export type DisciplineUpsertWithWhereUniqueWithoutCompetitionInput = {
    where: Prisma.DisciplineWhereUniqueInput;
    update: Prisma.XOR<Prisma.DisciplineUpdateWithoutCompetitionInput, Prisma.DisciplineUncheckedUpdateWithoutCompetitionInput>;
    create: Prisma.XOR<Prisma.DisciplineCreateWithoutCompetitionInput, Prisma.DisciplineUncheckedCreateWithoutCompetitionInput>;
};
export type DisciplineUpdateWithWhereUniqueWithoutCompetitionInput = {
    where: Prisma.DisciplineWhereUniqueInput;
    data: Prisma.XOR<Prisma.DisciplineUpdateWithoutCompetitionInput, Prisma.DisciplineUncheckedUpdateWithoutCompetitionInput>;
};
export type DisciplineUpdateManyWithWhereWithoutCompetitionInput = {
    where: Prisma.DisciplineScalarWhereInput;
    data: Prisma.XOR<Prisma.DisciplineUpdateManyMutationInput, Prisma.DisciplineUncheckedUpdateManyWithoutCompetitionInput>;
};
export type DisciplineScalarWhereInput = {
    AND?: Prisma.DisciplineScalarWhereInput | Prisma.DisciplineScalarWhereInput[];
    OR?: Prisma.DisciplineScalarWhereInput[];
    NOT?: Prisma.DisciplineScalarWhereInput | Prisma.DisciplineScalarWhereInput[];
    id?: Prisma.StringFilter<"Discipline"> | string;
    competitionId?: Prisma.StringFilter<"Discipline"> | string;
    name?: Prisma.StringFilter<"Discipline"> | string;
    slug?: Prisma.StringFilter<"Discipline"> | string;
};
export type DisciplineCreateWithoutApplicationsInput = {
    id?: string;
    name: string;
    slug: string;
    competition: Prisma.CompetitionCreateNestedOneWithoutDisciplinesInput;
};
export type DisciplineUncheckedCreateWithoutApplicationsInput = {
    id?: string;
    competitionId: string;
    name: string;
    slug: string;
};
export type DisciplineCreateOrConnectWithoutApplicationsInput = {
    where: Prisma.DisciplineWhereUniqueInput;
    create: Prisma.XOR<Prisma.DisciplineCreateWithoutApplicationsInput, Prisma.DisciplineUncheckedCreateWithoutApplicationsInput>;
};
export type DisciplineUpsertWithoutApplicationsInput = {
    update: Prisma.XOR<Prisma.DisciplineUpdateWithoutApplicationsInput, Prisma.DisciplineUncheckedUpdateWithoutApplicationsInput>;
    create: Prisma.XOR<Prisma.DisciplineCreateWithoutApplicationsInput, Prisma.DisciplineUncheckedCreateWithoutApplicationsInput>;
    where?: Prisma.DisciplineWhereInput;
};
export type DisciplineUpdateToOneWithWhereWithoutApplicationsInput = {
    where?: Prisma.DisciplineWhereInput;
    data: Prisma.XOR<Prisma.DisciplineUpdateWithoutApplicationsInput, Prisma.DisciplineUncheckedUpdateWithoutApplicationsInput>;
};
export type DisciplineUpdateWithoutApplicationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    competition?: Prisma.CompetitionUpdateOneRequiredWithoutDisciplinesNestedInput;
};
export type DisciplineUncheckedUpdateWithoutApplicationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    competitionId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type DisciplineCreateManyCompetitionInput = {
    id?: string;
    name: string;
    slug: string;
};
export type DisciplineUpdateWithoutCompetitionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    applications?: Prisma.ApplicationUpdateManyWithoutDisciplineNestedInput;
};
export type DisciplineUncheckedUpdateWithoutCompetitionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    applications?: Prisma.ApplicationUncheckedUpdateManyWithoutDisciplineNestedInput;
};
export type DisciplineUncheckedUpdateManyWithoutCompetitionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type DisciplineCountOutputType = {
    applications: number;
};
export type DisciplineCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    applications?: boolean | DisciplineCountOutputTypeCountApplicationsArgs;
};
export type DisciplineCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DisciplineCountOutputTypeSelect<ExtArgs> | null;
};
export type DisciplineCountOutputTypeCountApplicationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ApplicationWhereInput;
};
export type DisciplineSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    competitionId?: boolean;
    name?: boolean;
    slug?: boolean;
    competition?: boolean | Prisma.CompetitionDefaultArgs<ExtArgs>;
    applications?: boolean | Prisma.Discipline$applicationsArgs<ExtArgs>;
    _count?: boolean | Prisma.DisciplineCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["discipline"]>;
export type DisciplineSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    competitionId?: boolean;
    name?: boolean;
    slug?: boolean;
    competition?: boolean | Prisma.CompetitionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["discipline"]>;
export type DisciplineSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    competitionId?: boolean;
    name?: boolean;
    slug?: boolean;
    competition?: boolean | Prisma.CompetitionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["discipline"]>;
export type DisciplineSelectScalar = {
    id?: boolean;
    competitionId?: boolean;
    name?: boolean;
    slug?: boolean;
};
export type DisciplineOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "competitionId" | "name" | "slug", ExtArgs["result"]["discipline"]>;
export type DisciplineInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    competition?: boolean | Prisma.CompetitionDefaultArgs<ExtArgs>;
    applications?: boolean | Prisma.Discipline$applicationsArgs<ExtArgs>;
    _count?: boolean | Prisma.DisciplineCountOutputTypeDefaultArgs<ExtArgs>;
};
export type DisciplineIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    competition?: boolean | Prisma.CompetitionDefaultArgs<ExtArgs>;
};
export type DisciplineIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    competition?: boolean | Prisma.CompetitionDefaultArgs<ExtArgs>;
};
export type $DisciplinePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Discipline";
    objects: {
        competition: Prisma.$CompetitionPayload<ExtArgs>;
        applications: Prisma.$ApplicationPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        competitionId: string;
        name: string;
        slug: string;
    }, ExtArgs["result"]["discipline"]>;
    composites: {};
};
export type DisciplineGetPayload<S extends boolean | null | undefined | DisciplineDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DisciplinePayload, S>;
export type DisciplineCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DisciplineFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DisciplineCountAggregateInputType | true;
};
export interface DisciplineDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Discipline'];
        meta: {
            name: 'Discipline';
        };
    };
    findUnique<T extends DisciplineFindUniqueArgs>(args: Prisma.SelectSubset<T, DisciplineFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DisciplineClient<runtime.Types.Result.GetResult<Prisma.$DisciplinePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends DisciplineFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DisciplineFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DisciplineClient<runtime.Types.Result.GetResult<Prisma.$DisciplinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends DisciplineFindFirstArgs>(args?: Prisma.SelectSubset<T, DisciplineFindFirstArgs<ExtArgs>>): Prisma.Prisma__DisciplineClient<runtime.Types.Result.GetResult<Prisma.$DisciplinePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends DisciplineFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DisciplineFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DisciplineClient<runtime.Types.Result.GetResult<Prisma.$DisciplinePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends DisciplineFindManyArgs>(args?: Prisma.SelectSubset<T, DisciplineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DisciplinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends DisciplineCreateArgs>(args: Prisma.SelectSubset<T, DisciplineCreateArgs<ExtArgs>>): Prisma.Prisma__DisciplineClient<runtime.Types.Result.GetResult<Prisma.$DisciplinePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends DisciplineCreateManyArgs>(args?: Prisma.SelectSubset<T, DisciplineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends DisciplineCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, DisciplineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DisciplinePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends DisciplineDeleteArgs>(args: Prisma.SelectSubset<T, DisciplineDeleteArgs<ExtArgs>>): Prisma.Prisma__DisciplineClient<runtime.Types.Result.GetResult<Prisma.$DisciplinePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends DisciplineUpdateArgs>(args: Prisma.SelectSubset<T, DisciplineUpdateArgs<ExtArgs>>): Prisma.Prisma__DisciplineClient<runtime.Types.Result.GetResult<Prisma.$DisciplinePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends DisciplineDeleteManyArgs>(args?: Prisma.SelectSubset<T, DisciplineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends DisciplineUpdateManyArgs>(args: Prisma.SelectSubset<T, DisciplineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends DisciplineUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, DisciplineUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DisciplinePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends DisciplineUpsertArgs>(args: Prisma.SelectSubset<T, DisciplineUpsertArgs<ExtArgs>>): Prisma.Prisma__DisciplineClient<runtime.Types.Result.GetResult<Prisma.$DisciplinePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends DisciplineCountArgs>(args?: Prisma.Subset<T, DisciplineCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DisciplineCountAggregateOutputType> : number>;
    aggregate<T extends DisciplineAggregateArgs>(args: Prisma.Subset<T, DisciplineAggregateArgs>): Prisma.PrismaPromise<GetDisciplineAggregateType<T>>;
    groupBy<T extends DisciplineGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DisciplineGroupByArgs['orderBy'];
    } : {
        orderBy?: DisciplineGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DisciplineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDisciplineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: DisciplineFieldRefs;
}
export interface Prisma__DisciplineClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    competition<T extends Prisma.CompetitionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CompetitionDefaultArgs<ExtArgs>>): Prisma.Prisma__CompetitionClient<runtime.Types.Result.GetResult<Prisma.$CompetitionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    applications<T extends Prisma.Discipline$applicationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Discipline$applicationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ApplicationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface DisciplineFieldRefs {
    readonly id: Prisma.FieldRef<"Discipline", 'String'>;
    readonly competitionId: Prisma.FieldRef<"Discipline", 'String'>;
    readonly name: Prisma.FieldRef<"Discipline", 'String'>;
    readonly slug: Prisma.FieldRef<"Discipline", 'String'>;
}
export type DisciplineFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DisciplineSelect<ExtArgs> | null;
    omit?: Prisma.DisciplineOmit<ExtArgs> | null;
    include?: Prisma.DisciplineInclude<ExtArgs> | null;
    where: Prisma.DisciplineWhereUniqueInput;
};
export type DisciplineFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DisciplineSelect<ExtArgs> | null;
    omit?: Prisma.DisciplineOmit<ExtArgs> | null;
    include?: Prisma.DisciplineInclude<ExtArgs> | null;
    where: Prisma.DisciplineWhereUniqueInput;
};
export type DisciplineFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type DisciplineFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type DisciplineFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type DisciplineCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DisciplineSelect<ExtArgs> | null;
    omit?: Prisma.DisciplineOmit<ExtArgs> | null;
    include?: Prisma.DisciplineInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DisciplineCreateInput, Prisma.DisciplineUncheckedCreateInput>;
};
export type DisciplineCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.DisciplineCreateManyInput | Prisma.DisciplineCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DisciplineCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DisciplineSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DisciplineOmit<ExtArgs> | null;
    data: Prisma.DisciplineCreateManyInput | Prisma.DisciplineCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.DisciplineIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type DisciplineUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DisciplineSelect<ExtArgs> | null;
    omit?: Prisma.DisciplineOmit<ExtArgs> | null;
    include?: Prisma.DisciplineInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DisciplineUpdateInput, Prisma.DisciplineUncheckedUpdateInput>;
    where: Prisma.DisciplineWhereUniqueInput;
};
export type DisciplineUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.DisciplineUpdateManyMutationInput, Prisma.DisciplineUncheckedUpdateManyInput>;
    where?: Prisma.DisciplineWhereInput;
    limit?: number;
};
export type DisciplineUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DisciplineSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DisciplineOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DisciplineUpdateManyMutationInput, Prisma.DisciplineUncheckedUpdateManyInput>;
    where?: Prisma.DisciplineWhereInput;
    limit?: number;
    include?: Prisma.DisciplineIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type DisciplineUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DisciplineSelect<ExtArgs> | null;
    omit?: Prisma.DisciplineOmit<ExtArgs> | null;
    include?: Prisma.DisciplineInclude<ExtArgs> | null;
    where: Prisma.DisciplineWhereUniqueInput;
    create: Prisma.XOR<Prisma.DisciplineCreateInput, Prisma.DisciplineUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.DisciplineUpdateInput, Prisma.DisciplineUncheckedUpdateInput>;
};
export type DisciplineDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DisciplineSelect<ExtArgs> | null;
    omit?: Prisma.DisciplineOmit<ExtArgs> | null;
    include?: Prisma.DisciplineInclude<ExtArgs> | null;
    where: Prisma.DisciplineWhereUniqueInput;
};
export type DisciplineDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DisciplineWhereInput;
    limit?: number;
};
export type Discipline$applicationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type DisciplineDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DisciplineSelect<ExtArgs> | null;
    omit?: Prisma.DisciplineOmit<ExtArgs> | null;
    include?: Prisma.DisciplineInclude<ExtArgs> | null;
};
