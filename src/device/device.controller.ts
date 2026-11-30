import { posix as posixPath } from 'node:path';
import { Body, Delete, Injectable, NotFoundException, Post, Put, Req, ServiceUnavailableException, UseGuards } from '@nestjs/common';
import { Controller, Get, Param, Query, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { DeviceService } from './device.service.js';
import { TabCoordDto } from './dto/TapCoord.dto.js';
import { SwipeCoordDto } from './dto/SwipeCoord.dto.js';
import { WriteTextDto } from './dto/writeText.dto.js';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiExcludeEndpoint, ApiOkResponse, ApiOperation, ApiProduces, ApiResponse, ApiTags } from '@nestjs/swagger';
import DeviceDto from './dto/Device.dto.js';
import { QPSerialDto } from './dto/QPSerial.dto.js';
import { QPSerialPhonesubinfoDto } from './dto/QPSerialPhonesubinfo.dto.js';
import { QSImgQueryPngDto } from './dto/QSImgQueryPng.dto.js';
import { QPSerialKeyDto } from './dto/QPSerialKey.dto.js';
import { QSImgQueryJpegDto } from './dto/QSImgQueryJpeg.dto.js';
import { execOutDto } from './dto/execOut.dto.js';
import { startActivityDto } from './dto/startActivity.dto.js';
import { QPSerialClearDto } from './dto/QPSerialClear.dto.js';
import { OnOffDto } from './dto/onOff.dto.js';
import { PsEntry } from '@u4/adbkit';
import { QPSerialForwardDto } from './dto/QPSerialForward.dto.js';
import { fetch } from 'undici';
import { QSSmsOptionDto } from './dto/QSSmsOption.dto.js';
import { SMSDto } from './dto/sms.dto.js';
import { QPSerialIdDto } from './dto/QPSerialId.dto.js';
import { rebootDto } from './dto/reboot.dto.js';
import { PastTextDto } from './dto/pastText.dto.js';
import { TokenGuard } from '../auth/guard/token.guard.js';
import { type DroidUserFull } from '../db/user.entity.js';
import { GetUser } from '../auth/decorator/index.js';
import { QSSerialPropsDto } from './dto/QSSerialProps.js';
import { QSDeviceListDto } from './dto/QSDeviceList.js';
import { logAction } from '../common/Logger.js';
import pto from '../common/pto.js';
import { installApkDto } from './dto/InstallApk.dto.js';
import { QSMaxSize } from './dto/QSMaxSize.js';
import { QPPackageDto } from './dto/PackageAction.dto.js';
import { QPSettingsKeyDto, QPSettingsNamespaceDto, SetSettingBodyDto } from './dto/Settings.dto.js';
import { DeviceFileEntryDto, QSFilePathDto, QSRequiredFilePathDto } from './dto/FileBrowser.dto.js';
import { NotificationPanelDto, ScreenPowerDto } from './dto/ScrcpyActions.dto.js';

function checkaccess(serial: string, user?: DroidUserFull): void {
  if (!user) return;
  if (!user.allowDevice(serial)) throw new NotFoundException(`no visible device ${serial}`);
}

@ApiTags('Devices')
@Controller('/device')
@ApiBearerAuth('BearerToken')
@UseGuards(TokenGuard)
@Injectable()
export class DeviceController {
  constructor(private readonly phoneService: DeviceService) {
    // empty
  }
  /**
   * list devices
   */
  @ApiOperation({
    summary: 'List connected phone / track device connection',
    description: 'Get all visible phone serial numbers, If connected as websocket, get offline / online notification from adb service.',
  })
  @ApiOkResponse({
    isArray: true,
    type: DeviceDto,
    // links: {
    //   reboot_phone: {
    //     operationId: "PhoneController_reboot_Post",
    //     description: "the device identifyed by serial number",
    //     parameters: { serial: "$response.body#/0/id" },
    //   },
    //   reboot_phone_alt: {
    //     operationId: "PhoneController_reboot_Get",
    //     description: "the device identifyed by serial number",
    //     parameters: { serial: "$response.body#/0/id" },
    //   },
    //   write_text: {
    //     operationId: "PhoneController_write_Post",
    //     description: "the device identifyed by serial number",
    //     parameters: { serial: "$response.body#/0/id" },
    //   },
    // },
  })
  @Get('/')
  async getDevices(@GetUser() user: DroidUserFull, @Query() options: QSDeviceListDto, @Query() propsOptions: QSSerialPropsDto): Promise<DeviceDto[]> {
    let devices: DeviceDto[] = await this.phoneService.getDevices();
    if (user) devices = devices.filter((d) => user.allowDevice(d.id));
    if (options.thumbnails) {
      devices = await this.phoneService.addThumbnails(devices, options.thumbnails, options.width);
    }
    const maxTime = 1000;
    const maxPropsAge = 60000 * 60 * 24;
    if (propsOptions.prefix && propsOptions.prefix) {
      await Promise.all(
        devices.map(async (device) => {
          try {
            const p = pto(
              this.phoneService.getProps(device.id, maxPropsAge, propsOptions.prefix),
              maxTime,
              `Device ${device.id} getProps, can not get props in ${maxTime}ms`,
            );
            device.props = await p;
            //p.clear();
          } catch (e) {
            console.log(e);
          }
          // this.phoneService.getProps(device.id, 60000 * 60 * 24, propsOptions.prefix)
        }),
      );
      // for (const device of devices) {
      //   device.props = await this.phoneService.getProps(device.id, 60000 * 60 * 24, propsOptions.prefix);
      // }
    }
    return devices;
  }

  /**
   * /device/device/:serial/reboot
   */
  @Post('/:serial/reboot')
  @ApiOperation({
    description: 'reboot the device',
    summary: 'reboot the device to system, of to any availible mode using the type body option',
    // operationId: "PhoneController_reboot_Post",
  })
  async reboot_Post(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() body: rebootDto): Promise<void> {
    checkaccess(params.serial, user);
    await this.phoneService.reboot(params.serial, body.type);
  }
  /**
   * /device/:serial/reboot
   */
  // @Get("/:serial/reboot")
  // @ApiOperation({
  //   description: "reboot the devices GET flavor",
  //   summary: "reboot the devices",
  //   // operationId: "PhoneController_reboot_Post",
  // })
  // async reboot_Get(@Param() params: QueryParamSerialDto): Promise<void> {
  //   await this.phoneService.reboot(params.serial);
  // }
  @ApiOperation({
    summary: 'write text',
    description: 'write a text in the device',
  })
  @Post('/:serial/text')
  async write_Post(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() data: WriteTextDto): Promise<boolean> {
    checkaccess(params.serial, user);
    await this.phoneService.write(params.serial, data.text, data.delay);
    return true;
  }

  @ApiOperation({
    summary: 'get screen size',
    description: 'get device screen size',
  })
  @Get('/:serial/screen-size')
  screenSize_Get(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto): Promise<{ width: number; height: number }> {
    checkaccess(params.serial, user);
    return this.phoneService.getSize(params.serial);
  }

  /**
   * Presskey
   * /phone/:serial/press/:keyApiConsumes,
   */
  @ApiOperation({
    summary: 'press a special key in the device',
    description: `Press a special key in the device using android KeyCodes ex: 
- HOME = 3
- BACK = 4
- ENTER = 66

for [full list see here](https://android.googlesource.com/platform/frameworks/native/+/master/include/android/keycodes.h)`,
  })
  @Post('/:serial/press/:key')
  async press_Post(@GetUser() user: DroidUserFull, @Param() params: QPSerialKeyDto): Promise<void> {
    checkaccess(params.serial, user);
    await this.phoneService.press(params.serial, params.key);
  }
  // /**
  //  * Presskey
  //  * /phone/:serial/press/:key
  //  */
  // @Get("/:serial/press/:key")
  // async press_Get(@Param() params: QueryParamSerialKeyDto): Promise<void> {
  //   await this.phoneService.press(params.serial, params.key);
  // }

  /**
   * get device info
   * /phone/:serial/info
   */
  @ApiOperation({
    summary: 'emit a touch screen event',
    description: `Touch the screen in a specific position; all coordinates are provided in percent, so you do not need to care about the screen size.
    
The android device will receive a position as an integer; two-digit precision is enough to reach every pixel on the screen; for example, use 33,33 for a 1/3 of the screen.`,
  })
  @Post('/:serial/tap')
  async tap(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() coord: TabCoordDto): Promise<void> {
    checkaccess(params.serial, user);
    await this.phoneService.tap(params.serial, coord);
  }

  /**
   * get device info
   * /phone/:serial/info
   */
  @ApiOperation({
    summary: 'Swipe a finger in a straight line.',
    description: 'Swipe a finger in a straight line; if you want complete control of the swipe, use the WebSocket interface to stream your movement.',
  })
  @Post('/:serial/swipe')
  async swipe(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() coord: SwipeCoordDto): Promise<void> {
    checkaccess(params.serial, user);
    await this.phoneService.swipe(params.serial, coord);
  }

  @ApiOperation({
    summary: 'Execute a shell command.',
    description: 'Execute a shell command and retrieve the standard output response.',
  })
  @Post('/:serial/exec-out')
  execout(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() body: execOutDto): Promise<string> {
    checkaccess(params.serial, user);
    return this.phoneService.execOut(params.serial, body.command, body.sudo);
  }

  /**
   * get device info
   * /phone/:serial/info
   */
  @ApiOperation({
    summary: 'Get phone system props.',
    description: 'Get the phone props; those values are cached by default.',
  })
  @Get('/:serial/props')
  getProps(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Query() propsOptions: QSSerialPropsDto): Promise<Record<string, string>> {
    checkaccess(params.serial, user);
    const { prefix, maxAge } = propsOptions;
    return this.phoneService.getProps(params.serial, maxAge, prefix);
  }

  @ApiOperation({
    summary: 'Call iphonesubinfo service. (EXPERIMENTAL)',
    description: 'Call iphonesubinfo service. (EXPERIMENTAL) use with care; Ids depend on the android version.',
  })
  @Get('/:serial/phonesubinfo/:id')
  getIphonesubinfo(@GetUser() user: DroidUserFull, @Param() params: QPSerialPhonesubinfoDto): Promise<string> {
    checkaccess(params.serial, user);
    return this.phoneService.getIphonesubinfo(params.serial, params.id);
  }

  @ApiOperation({
    summary: 'Clear package data.',
    description: 'Clear package data.',
  })
  @Post('/:serial/clear/*package')
  clearPackage(@GetUser() user: DroidUserFull, @Param() params: QPSerialClearDto): Promise<boolean> {
    checkaccess(params.serial, user);
    return this.phoneService.clear(params.serial, params.package);
  }

  @ApiExcludeEndpoint()
  @Get('/:serial/clear/*package')
  clearPackageGet(@GetUser() user: DroidUserFull, @Param() params: QPSerialClearDto): Promise<boolean> {
    checkaccess(params.serial, user);
    return this.phoneService.clear(params.serial, params.package);
  }

  @ApiOperation({
    summary: 'Past text from clipboard.',
    description: 'Past text from clipboard.',
  })
  @Post('/:serial/past')
  pastClipboard(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() data: PastTextDto): Promise<void> {
    checkaccess(params.serial, user);
    return this.phoneService.pastText(params.serial, data.text);
  }
  // @Get("/:serial/past")
  // @ApiExcludeEndpoint()
  // async pastClipboardGet(@Param() params: QPSerialPastDto): Promise<void> {
  //   return this.phoneService.pastText(params.serial, params.text);
  // }

  /**
   * get live screen
   * /phone/:serial/png
   */
  @ApiOperation({
    summary: 'Capture screen as PNG',
    description:
      'PNG capture is a slow process, relaying on screencap android binary; this call handles excessive call rate for you; you can also explicitly provide a png expiration time.',
  })
  @Get('/:serial/png')
  @ApiProduces('image/png')
  // @Header('Content-Type', 'image/png')
  async getPng(@GetUser() user: DroidUserFull, @Res() response: Response, @Param() params: QPSerialDto, @Query() query: QSImgQueryPngDto): Promise<void> {
    checkaccess(params.serial, user);
    const buffer: Buffer = await this.phoneService.getDeviceScreenPng(params.serial, query);
    response.set('Content-Length', `${buffer.length}`);
    response.set('Content-Type', 'image/png');
    response.send(buffer);
  }

  /**
   * /phone/:serial/jpeg
   */
  @ApiOperation({
    summary: 'Capture screen as JPG',
    description: 'Send the last minicap captured JPEG.',
  })
  @Get('/:serial/jpeg')
  @ApiProduces('image/jpeg')
  // @Header('Content-Type', 'image/jpeg')
  async getJpeg(@GetUser() user: DroidUserFull, @Res() response: Response, @Param() params: QPSerialDto, @Query() query: QSImgQueryJpegDto): Promise<void> {
    checkaccess(params.serial, user);
    const option = {
      reload: query.reload,
      scall: query.scall,
      width: query.width,
      fileExt: '.jpeg' as const,
      quality: query.quality,
    };
    const buffer: Buffer = await this.phoneService.getDeviceScreen(params.serial, option);
    response.set('Content-Length', `${buffer.length}`);
    response.set('Content-Type', 'image/jpeg');
    response.send(buffer);
  }

  /**
   * /phone/:serial/webp
   */
  @ApiOperation({
    summary: 'Capture screen as webP',
    description: 'Send the last minicap captured webP.',
  })
  @Get('/:serial/webp')
  @ApiProduces('image/webp')
  // @Header('Content-Type', 'image/jpeg')
  async getWebp(@GetUser() user: DroidUserFull, @Res() response: Response, @Param() params: QPSerialDto, @Query() query: QSImgQueryJpegDto): Promise<void> {
    checkaccess(params.serial, user);
    const option = {
      reload: query.reload,
      scall: query.scall,
      width: query.width,
      fileExt: '.webp' as const,
      quality: query.quality,
    };
    const buffer: Buffer = await this.phoneService.getDeviceScreen(params.serial, option);
    response.set('Content-Length', `${buffer.length}`);
    response.set('Content-Type', 'image/webp');
    response.send(buffer);
  }

  @ApiOperation({
    summary: 'Control wifi state.',
    description: 'Enable / disable wifi, or toogle if to the expected value',
  })
  @Post('/:serial/wifi')
  async setWifi(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() body: OnOffDto): Promise<void> {
    checkaccess(params.serial, user);
    await this.phoneService.setSvc(params.serial, 'wifi', body.mode);
  }

  @ApiOperation({
    summary: 'Control mobile data state.',
    description: 'Enable / disable mobile data, or toogle if to the expected value',
  })
  @Post('/:serial/data')
  async setData(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() body: OnOffDto): Promise<void> {
    checkaccess(params.serial, user);
    await this.phoneService.setSvc(params.serial, 'data', body.mode);
  }

  @ApiOperation({
    summary: 'Control airplane state.',
    description: 'Enable / disable airplane, or toogle if to the expected value',
  })
  @Post('/:serial/airplane')
  async setAirplane(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() body: OnOffDto): Promise<boolean> {
    checkaccess(params.serial, user);
    try {
      return await this.phoneService.setAirplane(params.serial, body.mode);
    } catch (e) {
      logAction(params.serial, `/${params.serial}/airplane failed: ${(e as Error).message}`);
    }
    return false;
  }

  @ApiOperation({
    summary: 'List all packages.',
    description: 'List all packages.',
  })
  @Get('/:serial/packages')
  getPackages(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto): Promise<string[]> {
    checkaccess(params.serial, user);
    return this.phoneService.getPackages(params.serial);
  }

  @ApiOperation({
    summary: 'List all running process.',
    description: 'List all running process.',
  })
  @Get('/:serial/ps')
  getPs(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto): Promise<Array<Partial<PsEntry>>> {
    checkaccess(params.serial, user);
    return this.phoneService.getPs(params.serial);
  }

  @ApiOperation({
    summary: 'Get SMS.',
    description:
      'Get SMS message from internal SQLite database, this call only works on rooter devices and requier the sqlite3 binary to be present on the devices.',
  })
  @ApiResponse({ status: 200, description: 'SMS list.', isArray: true, type: SMSDto })
  @Get('/:serial/SMS')
  getSMS(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Query() options: QSSmsOptionDto): Promise<SMSDto[]> {
    checkaccess(params.serial, user);
    return this.phoneService.getSMS(params.serial, options);
  }

  @ApiOperation({
    summary: 'Delete SMS.',
    description: "Delete a SMS message identify by it's id.",
  })
  @Delete('/:serial/SMS/:id')
  deleteSMS(@GetUser() user: DroidUserFull, @Param() params: QPSerialIdDto): Promise<boolean> {
    checkaccess(params.serial, user);
    return this.phoneService.deleteSMS(params.serial, params.id);
  }

  @ApiOperation({
    summary: 'start Activity.',
    description: 'start Activity.',
  })
  @Post('/:serial/start-activity')
  async startActivity(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() body: startActivityDto): Promise<boolean> {
    checkaccess(params.serial, user);
    const ret = await this.phoneService.startActivity(params.serial, body);
    return ret;
  }

  @ApiOperation({
    summary: 'Forward http request.',
    description: 'Forward http request to the android device.',
  })
  @Get('/:serial/fw/:remote/*path')
  async forwardGet(@GetUser() user: DroidUserFull, @Req() req: Request, @Res() response: Response, @Param() params: QPSerialForwardDto): Promise<any> {
    // console.log('REQ: /:serial/fw/:remote/*path');
    checkaccess(params.serial, user);
    const port = Number(params.serial) > 0 ? Number(params.serial) : await this.phoneService.forward(params.serial, params.remote);
    const path = Array.isArray(params.path) ? params.path.join('/') : params.path;
    const url = `http://127.0.0.1:${port}/${path}`;
    // const headersFlat = Object.entries(req.headers).filter(([k]) => {
    //   k = k.toLocaleString();
    //   if (k === "host") return false;
    //   // if (k === "connection") return false;
    //   // if (k.startsWith("sec-")) return false;
    //   // if (k.startsWith("upgrade-")) return false;
    //   return true;
    // });
    // const headers = Object.fromEntries(headersFlat);
    try {
      const req2 = await fetch(url, { method: 'GET' }); // , headers
      const arrayBuffer = await req2.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      // const headers2 = Object.fromEntries(req2.headers.entries());
      const headers2 = { ...req2.headers };
      response.set(headers2);
      response.send(buffer);
      // console.log('sucess');
    } catch (e) {
      // console.log('Ret Error', e);
      // console.error('Fetch Error URL:', url, headers, e);
      if (e instanceof Error) {
        if ('cause' in e && e.cause instanceof Error) {
          throw new ServiceUnavailableException(e.cause.message);
        }
        throw new ServiceUnavailableException(e.message);
      }
      throw new ServiceUnavailableException(e);
    }
  }

  //@Post("/:serial/fw/:remote/*path")
  //async forwardPost(@Req() req: Request, @Res() response: Response, @Param() params: QPSerialForwardDto): Promise<any> {
  //  const port = await this.phoneService.forward(params.serial, params.remote);
  //  const url = `http://127.0.0.1:${port}/${params.path}`;
  //  // http://127.0.0.1:59170/json/list
  //  const headersFlat = Object.entries(req.headers).filter(([k]) => {
  //    k = k.toLocaleString();
  //    if (k === "host") return false;
  //    if (k === "connection") return false;
  //    return true;
  //  });
  //  const headers = Object.fromEntries(headersFlat);
  //  try {
  //    const req2 = await fetch(url, { method: "POST", headers });
  //    const arrayBuffer = await req2.arrayBuffer();
  //    const buffer = Buffer.from(arrayBuffer);
  //    const headers2 = Object.fromEntries(req2.headers.entries());
  //    response.set(headers2);
  //    response.send(buffer);
  //  } catch (e) {
  //    console.log(url, headers, e);
  //  }
  //}

  /**
   * get device info
   * /device/:serial/info
   */
  @Get(':serial/log')
  @ApiOperation({ description: 'Get device last logs', summary: 'get device logs' })
  async getLog(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Query() args: QSMaxSize): Promise<string> {
    checkaccess(params.serial, user);
    const logs: string = await this.phoneService.getLog(params.serial, args.size);
    return logs;
  }

  /**
   * get device info
   * /device/:serial/info
   */
  @Post(':serial/install')
  @ApiOperation({ description: 'Install an APK', summary: 'Install an APK to the device, the apk is provided with an URL.' })
  install(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() body: installApkDto): Promise<boolean> {
    checkaccess(params.serial, user);
    return this.phoneService.installApk(params.serial, body.link);
  }

  @Post(':serial/install-apk')
  @ApiConsumes('application/octet-stream', 'application/vnd.android.package-archive')
  @ApiBody({
    description: 'Raw APK binary payload',
    schema: { type: 'string', format: 'binary' },
  })
  @ApiOperation({
    summary: 'Upload and install a local APK file',
    description: 'Streams an APK binary directly to the device temporary folder and installs it.',
  })
  installUploadedApk(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Req() req: Request): Promise<boolean> {
    checkaccess(params.serial, user);
    return this.phoneService.installApkStream(params.serial, req);
  }

  @Post(':serial/launch/:package')
  @ApiOperation({
    summary: 'Launch an installed package',
    description: 'Launches the main LAUNCHER activity of an installed Android package.',
  })
  launchPackage(@GetUser() user: DroidUserFull, @Param() params: QPPackageDto): Promise<{ launched: boolean; output: string }> {
    checkaccess(params.serial, user);
    return this.phoneService.launchPackage(params.serial, params.package);
  }

  @Post(':serial/force-stop/:package')
  @ApiOperation({
    summary: 'Force-stop an installed package',
    description: 'Runs am force-stop on the specified package.',
  })
  forceStopPackage(@GetUser() user: DroidUserFull, @Param() params: QPPackageDto): Promise<boolean> {
    checkaccess(params.serial, user);
    return this.phoneService.forceStopPackage(params.serial, params.package);
  }

  @Delete(':serial/package/:package')
  @ApiOperation({
    summary: 'Uninstall a package',
    description: 'Uninstalls the specified package from the device.',
  })
  uninstallPackage(@GetUser() user: DroidUserFull, @Param() params: QPPackageDto): Promise<boolean> {
    checkaccess(params.serial, user);
    return this.phoneService.uninstallPackage(params.serial, params.package);
  }

  @Get(':serial/settings/:namespace')
  @ApiOperation({
    summary: 'List Android settings in a namespace',
    description: 'Lists key-value pairs from system, secure, or global Android settings.',
  })
  getSettings(@GetUser() user: DroidUserFull, @Param() params: QPSettingsNamespaceDto): Promise<Record<string, string>> {
    checkaccess(params.serial, user);
    return this.phoneService.getSettings(params.serial, params.namespace);
  }

  @Put(':serial/settings/:namespace/:key')
  @ApiOperation({
    summary: 'Update an Android setting',
    description: 'Sets a key in system, secure, or global Android settings.',
  })
  setSetting(@GetUser() user: DroidUserFull, @Param() params: QPSettingsKeyDto, @Body() body: SetSettingBodyDto): Promise<{ key: string; value: string }> {
    checkaccess(params.serial, user);
    return this.phoneService.setSetting(params.serial, params.namespace, params.key, body.value);
  }

  @Get(':serial/files')
  @ApiOperation({
    summary: 'List files in a device directory',
    description: 'Reads directory entries on the Android device via ADB sync.',
  })
  @ApiOkResponse({ type: DeviceFileEntryDto, isArray: true })
  listFiles(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Query() query: QSFilePathDto): Promise<DeviceFileEntryDto[]> {
    checkaccess(params.serial, user);
    return this.phoneService.listFiles(params.serial, query.path);
  }

  @Get(':serial/files/download')
  @ApiProduces('application/octet-stream')
  @ApiOperation({
    summary: 'Download a file from the device',
    description: 'Streams a file from the Android device via ADB pull.',
  })
  async downloadFile(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Query() query: QSRequiredFilePathDto, @Res() res: Response): Promise<void> {
    checkaccess(params.serial, user);
    const stream = await this.phoneService.pullFile(params.serial, query.path);
    const fileName = posixPath.basename(query.path) || 'download.bin';
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName.replace(/"/g, '_')}"`);
    stream.on('error', (err) => {
      if (!res.headersSent) {
        res.status(500).json({ message: err.message });
      } else {
        res.destroy(err);
      }
    });
    stream.pipe(res);
  }

  @Post(':serial/files/upload')
  @ApiConsumes('application/octet-stream')
  @ApiBody({
    description: 'Raw file binary payload',
    schema: { type: 'string', format: 'binary' },
  })
  @ApiOperation({
    summary: 'Upload a file to the device',
    description: 'Streams a binary file to the specified path on the Android device via ADB push.',
  })
  uploadFile(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Query() query: QSRequiredFilePathDto, @Req() req: Request): Promise<boolean> {
    checkaccess(params.serial, user);
    return this.phoneService.pushFile(params.serial, query.path, req);
  }

  @Delete(':serial/files')
  @ApiOperation({
    summary: 'Delete a file or directory on the device',
    description: 'Deletes the specified path on the Android device.',
  })
  deleteFile(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Query() query: QSRequiredFilePathDto): Promise<boolean> {
    checkaccess(params.serial, user);
    return this.phoneService.deleteFile(params.serial, query.path);
  }

  @Get(':serial/clipboard')
  @ApiOperation({
    summary: 'Read device clipboard via Scrcpy',
    description: 'Reads the current text content of the Android clipboard using Scrcpy control protocol.',
  })
  getClipboard(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto): Promise<{ text: string }> {
    checkaccess(params.serial, user);
    return this.phoneService.getClipboard(params.serial);
  }

  @Post(':serial/rotate')
  @ApiOperation({
    summary: 'Rotate device orientation via Scrcpy',
    description: 'Triggers native Scrcpy device rotation.',
  })
  rotateDevice(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto): Promise<boolean> {
    checkaccess(params.serial, user);
    return this.phoneService.rotateDevice(params.serial);
  }

  @Post(':serial/notifications')
  @ApiOperation({
    summary: 'Expand or collapse notification panel via Scrcpy',
    description: 'Expands or collapses the Android notification shade via Scrcpy.',
  })
  setNotifications(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() body: NotificationPanelDto): Promise<boolean> {
    checkaccess(params.serial, user);
    return this.phoneService.setNotificationPanel(params.serial, body.open);
  }

  @Post(':serial/screen-power')
  @ApiOperation({
    summary: 'Set physical display power mode via Scrcpy',
    description: 'Turns the physical phone display off or on while keeping Scrcpy mirroring active.',
  })
  setScreenPower(@GetUser() user: DroidUserFull, @Param() params: QPSerialDto, @Body() body: ScreenPowerDto): Promise<boolean> {
    checkaccess(params.serial, user);
    return this.phoneService.setScreenPower(params.serial, body.on);
  }
}
