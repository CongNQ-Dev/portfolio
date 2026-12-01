import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ResumeService } from '../../application/resume.service';

@ApiTags('resume')
@Controller('education')
export class EducationController {
  constructor(private readonly resumeService: ResumeService) {}

  @Get()
  @ApiOperation({ summary: 'Get education entries' })
  async getEducation() {
    return this.resumeService.getEducation();
  }
}
