import {
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';

@ApiTags('applications')
@Controller('applications')
export class ApplicationsController {
  constructor(
    private readonly applicationsService: ApplicationsService,
  ) {}

  @Post()
  create(@Body() dto: CreateApplicationDto) {
    return this.applicationsService.create(dto);
  }

  @Get('admin/overview')
  getAdminOverview() {
    return this.applicationsService.getAdminOverview();
  }

  @Get(':publicNumber/status')
  getStatus(
    @Param('publicNumber') publicNumber: string,
  ) {
    return this.applicationsService.getStatus(
      publicNumber,
    );
  }
}