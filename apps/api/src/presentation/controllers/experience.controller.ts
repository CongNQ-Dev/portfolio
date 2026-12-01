import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ResumeService } from '../../application/resume.service';

@ApiTags('resume')
@Controller('experience')
export class ExperienceController {
  constructor(private readonly resumeService: ResumeService) {}

  @Get()
  @ApiOperation({ summary: 'Get work experience, newest first' })
  async getExperience() {
    return this.resumeService.getExperience();
  }
}
