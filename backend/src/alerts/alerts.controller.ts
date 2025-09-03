import { Controller, Get, Patch, Param, Body } from '@nestjs/common';
@Controller('alerts')
export class AlertsController {
@Get()
findAll(){return [{id:1,patient:'John Doe',status:'pending'}];}
@Patch(':id')
update(@Param('id')id:string,@Body()body:{status:string}){return {id,...body};}}
