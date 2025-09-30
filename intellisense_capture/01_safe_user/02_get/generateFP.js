
function _0x2e76f4(_0x5d63fd) {
    for (var _0x7690c1 = [], _0x3cb6f6 = 0;_0x3cb6f6 < _0x5d63fd;_0x3cb6f6++) {
        var _0x255b48 = Math['random']() * 62;
        _0x255b48 = Math['floor'](_0x255b48),
            _0x7690c1['push']('aZbY0cXdW1eVf2Ug3Th4SiR5jQk6PlO7mNn8MoL9pKqJrIsHtGuFvEwDxCyBzA'.charAt(_0x255b48));
    }
    return _0x7690c1['join']('');
}
function _0x49792c() {
    // 这里就是 Canvas 指纹 ，直接定死即可，当然也可以生成
    // try {
    var _0x5c9a07 = _0x112b90['createElement']('canvas')  // _0x112b90 --> document
        , _0x2484d1 = _0x5c9a07['getContext']('2d')
        , _0x4b7ee6 = 'mwC nkbafjord phsgly exvt zqiu, ὠ tphst/:/uhbgtic.mo/levva';
    return _0x2484d1['textBaseline'] = 'top',
        _0x2484d1['font'] = "70px 'Arial'",
        _0x2484d1['textBaseline'] = 'alphabetic',
        _0x2484d1['fillStyle'] = '#f60',
        _0x2484d1['fillRect'](125, 1, 62, 20),
        _0x2484d1['fillStyle'] = '#069',
        _0x2484d1['fillText'](_0x4b7ee6, 2, 15),
        _0x2484d1['fillStyle'] = 'rgba(102, 204, 0, 0.7)',
        _0x2484d1['fillText'](_0x4b7ee6, 4, 17),
        _0x5c9a07['toDataURL']();
    // } catch (_0x4c1a6e) {
    //     return _0x2329c0[0xf3];
    // }
}
function _0x5333c0() {
    // 一样的指纹收集 设备指纹识别
    var _0x4252cb = _0x112b90['createElement']('div')  // _0x112b90 --> document
        , _0x2e81af = []
        , _0x47837b = ["ActiveBorder", "ActiveCaption", "AppWorkspace", "Background", "ButtonFace", "ButtonHighlight", "ButtonShadow", "ButtonText", "CaptionText", "GrayText", "Highlight", "HighlightText", "InactiveBorder", "InactiveCaption", "InactiveCaptionText", "InfoBackground", "InfoText", "Menu", "MenuText", "Scrollbar", "ThreeDDarkShadow", "ThreeDFace", "ThreeDHighlight", "ThreeDLightShadow", "ThreeDShadow", "Window", "WindowFrame", "WindowText"];
    if (!window['getComputedStyle'])
        return _0x2e81af['join']('');
    for (var _0x5999a9 = 0;_0x5999a9 < _0x47837b['length'];_0x5999a9++)
        try {
            _0x112b90['body']['appendChild'](_0x4252cb),
                _0x4252cb['style']['color'] = _0x47837b[_0x5999a9],
                _0x2e81af['push'](_0x47837b[_0x5999a9]),
                _0x2e81af['push'](window['getComputedStyle'](_0x4252cb)['getPropertyValue']('color')),
                _0x112b90['body']['removeChild'](_0x4252cb);
        } catch (_0x354609) {
            _0x2e81af['push']('get system colors exception');
        }
    return _0x2e81af['join'](':');
}
// function _0x5285c4(_0x17ee77, _0x473d8e, _0x1f0dd7) {
//     var _0x1fc7cf = [];
//     return null == _0x17ee77 ? _0x1fc7cf : _0x2d0f13 && _0x17ee77['map'] === _0x2d0f13 ? _0x17ee77['map'](_0x473d8e, _0x1f0dd7) : (_0x333a8e(_0x17ee77, function(_0x171834, _0xcc663, _0x38982a) {
//         _0x1fc7cf[_0x1fc7cf['length']] = _0x473d8e['call'](_0x1f0dd7, _0x171834, _0xcc663, _0x38982a);
//     }),
//     _0x1fc7cf);
// }
// function _0x333a8e(_0x347bec, _0x1f18da, _0x37d931) {
//     if (null !== _0x347bec) {
//         if (_0x22907e && _0x347bec['forEach'] === _0x22907e)
//             _0x347bec['forEach'](_0x1f18da, _0x37d931);
//         else {
//             if (_0x347bec['length'] === +_0x347bec['length']) {
//                 for (var _0x523bf5 = 0, _0x447392 = _0x347bec['length']; _0x523bf5 < _0x447392 && _0x1f18da['call'](_0x37d931, _0x347bec[_0x523bf5], _0x523bf5, _0x347bec) !== {}; _0x523bf5++)
//                     ;
//             } else {
//                 for (_0x523bf5 in _0x347bec)
//                     if (_0x347bec['hasOwnProperty'](_0x523bf5) && _0x1f18da['call'](_0x37d931, _0x347bec[_0x523bf5], _0x523bf5, _0x347bec) === {})
//                         break;
//             }
//         }
//     }
// }
function _0x46ab48() {
    //收集浏览器 navigator.plugins 列表中的信息（包括名字、描述、MIME 类型和后缀），并与一个预设插件名列表比对，生成唯一的插件特征字符串。
    if (!_0x25d405['plugins'])  //_0x25d405--> Navigator 
        return '';
    var _0x2ac7f3 = ["4game", "AdblockPlugin", "AdobeExManCCDetect", "AdobeExManDetect", "Alawar NPAPI utils", "Aliedit Plug-In", "Alipay Security Control 3", "AliSSOLogin plugin", "AmazonMP3DownloaderPlugin", "AOL Media Playback Plugin", "AppUp", "ArchiCAD", "AVG SiteSafety plugin", "Babylon ToolBar", "Battlelog Game Launcher", "BitCometAgent", "Bitdefender QuickScan", "BlueStacks Install Detector", "CatalinaGroup Update", "Citrix ICA Client", "Citrix online plug-in", "Citrix Receiver Plug-in", "Coowon Update", "DealPlyLive Update", "Default Browser Helper", "DivX Browser Plug-In", "DivX Plus Web Player", "DivX VOD Helper Plug-in", "doubleTwist Web Plugin", "Downloaders plugin", "downloadUpdater", "eMusicPlugin DLM6", "ESN Launch Mozilla Plugin", "ESN Sonar API", "Exif Everywhere", "Facebook Plugin", "File Downloader Plug-in", "FileLab plugin", "FlyOrDie Games Plugin", "Folx 3 Browser Plugin", "FUZEShare", "GDL Object Web Plug-in 16.00", "GFACE Plugin", "Ginger", "Gnome Shell Integration", "Google Earth Plugin", "Google Earth Plug-in", "Google Gears 0.5.33.0", "Google Talk Effects Plugin", "Google Update", "Harmony Firefox Plugin", "Harmony Plug-In", "Heroes & Generals live", "HPDetect", "Html5 location provider", "IE Tab plugin", "iGetterScriptablePlugin", "iMesh plugin", "Kaspersky Password Manager", "LastPass", "LogMeIn Plugin 1.0.0.935", "LogMeIn Plugin 1.0.0.961", "Ma-Config.com plugin", "Microsoft Office 2013", "MinibarPlugin", "Native Client", "Nitro PDF Plug-In", "Nokia Suite Enabler Plugin", "Norton Identity Safe", "npAPI Plugin", "NPLastPass", "NPPlayerShell", "npTongbuAddin", "NyxLauncher", "Octoshape Streaming Services", "Online Storage plug-in", "Orbit Downloader", "Pando Web Plugin", "Parom.TV player plugin", "PDF integrado do WebKit", "PDF-XChange Viewer", "PhotoCenterPlugin1.1.2.2", "Picasa", "PlayOn Plug-in", "QQ2013 Firefox Plugin", "QQDownload Plugin", "QQMiniDL Plugin", "QQMusic", "RealDownloader Plugin", "Roblox Launcher Plugin", "RockMelt Update", "Safer Update", "SafeSearch", "Scripting.Dictionary", "SefClient Plugin", "Shell.UIHelper", "Silverlight Plug-In", "Simple Pass", "Skype Web Plugin", "SumatraPDF Browser Plugin", "Symantec PKI Client", "Tencent FTN plug-in", "Thunder DapCtrl NPAPI Plugin", "TorchHelper", "Unity Player", "Uplay PC", "VDownloader", "Veetle TV Core", "VLC Multimedia Plugin", "Web Components", "WebKit-integrierte PDF", "WEBZEN Browser Extension", "Wolfram Mathematica", "WordCaptureX", "WPI Detector 1.4", "Yandex Media Plugin", "Yandex PDF Viewer", "YouTube Plug-in", "zako"]
        , _0x4f0aff = []
        , _0x23e9b7 = {};
    return _0x4f0aff['push'](_0x5285c4(_0x25d405['plugins'], function (_0x45c195) {
        _0x23e9b7[_0x45c195['name']] = 1;
        var _0x165cde = _0x5285c4(_0x45c195, function (_0x15862c) {
            return [_0x15862c['type'], _0x15862c['suffixes']]['join']('~');
        })['join'](',');
        return [_0x45c195['name'], _0x45c195['description'], _0x165cde]['join']('::');
    }, this)['join']('$')),
        _0x4f0aff['push'](_0x5285c4(_0x2ac7f3, function (_0x377542) {
            if (_0x23e9b7[_0x377542])
                return '';
            if (_0x377542 = _0x25d405['plugins'][_0x377542],
                !_0x377542)
                return '';
            var _0x43fabd = _0x5285c4(_0x377542, function (_0x1e2530) {
                return [_0x1e2530['type'], _0x1e2530['suffixes']]['join']('~');
            })['join'](',');
            return [_0x377542['name'], _0x377542['description'], _0x43fabd]['join']('::');
        }, this)['join'](';')),
        _0x4f0aff['join'](';');
}

function _0x40a158(_0x483f83, _0x3f801c) {
    if (_0x483f83 <= 0)
        return [0];
    for (var _0x151126 = [], _0x26fb9d = 0;_0x26fb9d < _0x483f83;_0x26fb9d++)
        _0x151126['push'](_0x3f801c);
    return _0x151126;
}
function _0x36a85e(_0x5de869, _0x2636a4) {
    // if (_0x5de869 < 0 || _0x5de869 >= 10)
    //     throw Error(_0x2329c0[0x20]);
    _0x2636a4 = _0x40a158(_0x2636a4, '0'),
        _0x5de869 = '' + _0x5de869;
    for (var _0x45a864 = 0, _0x48eb47 = 0;_0x45a864 < _0x2636a4['length'] && _0x48eb47 < _0x5de869['length'];_0x48eb47++)
        _0x5de869['charAt'](_0x48eb47) != '.' && (_0x2636a4[_0x45a864++] = _0x5de869['charAt'](_0x48eb47));
    return parseInt(_0x2636a4['join'](''));
}
function _0x137a8e(_0x414a82, _0x2e493b, _0x47f390, _0x1a7ed4) {
    if (_0x414a82 = '' + _0x414a82,
        _0x414a82['length'] > _0x47f390)
        throw Error('1111');
    if (_0x414a82['length'] == _0x47f390)
        return _0x414a82;
    var _0x5e4ddd = [];
    _0x2e493b || _0x5e4ddd['push'](_0x414a82);
    for (var _0x2807cd = _0x414a82['length'];_0x2807cd < _0x47f390;_0x2807cd++)
        _0x5e4ddd['push'](_0x1a7ed4);
    return _0x2e493b && _0x5e4ddd['push'](_0x414a82),
        _0x5e4ddd['join']('');
}

function _0x61b736(_0x17aaa4) {
    var _0x162aef, _0x38f9c2 = 31, _0x52044a = _0x17aaa4['length'] & 3, _0x411f3e = _0x17aaa4['length'] - _0x52044a, _0x4a8e50 = _0x38f9c2;
    _0x38f9c2 = 3432918353;
    var _0x1eec2e = 461845907;
    for (_0x162aef = 0;_0x162aef < _0x411f3e;) {
        var _0x1accd1 = _0x17aaa4['charCodeAt'](_0x162aef) & 255 | (_0x17aaa4['charCodeAt'](++_0x162aef) & 255) << 8 | (_0x17aaa4['charCodeAt'](++_0x162aef) & 255) << 16 | (_0x17aaa4['charCodeAt'](++_0x162aef) & 255) << 24;
        ++_0x162aef,
            _0x1accd1 = (_0x1accd1 & 65535) * _0x38f9c2 + (((_0x1accd1 >>> 16) * _0x38f9c2 & 65535) << 16) & 4294967295,
            _0x1accd1 = _0x1accd1 << 15 | _0x1accd1 >>> 17,
            _0x1accd1 = (_0x1accd1 & 65535) * _0x1eec2e + (((_0x1accd1 >>> 16) * _0x1eec2e & 65535) << 16) & 4294967295,
            _0x4a8e50 ^= _0x1accd1,
            _0x4a8e50 = _0x4a8e50 << 13 | _0x4a8e50 >>> 19,
            _0x4a8e50 = (_0x4a8e50 & 65535) * 5 + (((_0x4a8e50 >>> 16) * 5 & 65535) << 16) & 4294967295,
            _0x4a8e50 = (_0x4a8e50 & 65535) + 27492 + (((_0x4a8e50 >>> 16) + 58964 & 65535) << 16);
    }
    switch (_0x1accd1 = 0,
    _0x52044a) {
        case 3:
            _0x1accd1 ^= (_0x17aaa4['charCodeAt'](_0x162aef + 2) & 255) << 16;
        case 2:
            _0x1accd1 ^= (_0x17aaa4['charCodeAt'](_0x162aef + 1) & 255) << 8;
        case 1:
            _0x1accd1 ^= _0x17aaa4['charCodeAt'](_0x162aef) & 255,
                _0x1accd1 = (_0x1accd1 & 65535) * _0x38f9c2 + (((_0x1accd1 >>> 16) * _0x38f9c2 & 65535) << 16) & 4294967295,
                _0x1accd1 = _0x1accd1 << 15 | _0x1accd1 >>> 17,
                _0x1accd1 = (_0x1accd1 & 65535) * _0x1eec2e + (((_0x1accd1 >>> 16) * _0x1eec2e & 65535) << 16) & 4294967295,
                _0x4a8e50 ^= _0x1accd1;
    }
    _0x4a8e50 ^= _0x17aaa4['length'],
        _0x4a8e50 ^= _0x4a8e50 >>> 16,
        _0x4a8e50 = (_0x4a8e50 & 65535) * 2246822507 + (((_0x4a8e50 >>> 16) * 2246822507 & 65535) << 16) & 4294967295,
        _0x4a8e50 ^= _0x4a8e50 >>> 13,
        _0x4a8e50 = (_0x4a8e50 & 65535) * 3266489909 + (((_0x4a8e50 >>> 16) * 3266489909 & 65535) << 16) & 4294967295,
        _0x4a8e50 ^= _0x4a8e50 >>> 16,
        _0x17aaa4 = _0x4a8e50 >>> 0,
        _0x52044a = [],
        _0x52044a['push'](_0x17aaa4);
    // try {
    for (var _0x4adbff, _0x1681cb = _0x17aaa4 + '', _0x29f86c = 0, _0x5b3bca = 0, _0x5a639 = 0;_0x5a639 < _0x1681cb['length'];_0x5a639++)
        // try {  
        var _0x283a5a = parseInt(_0x1681cb['charAt'](_0x5a639) + '');
    _0x29f86c = _0x283a5a || _0x283a5a === 0 ? _0x29f86c + _0x283a5a : _0x29f86c + 1,
        _0x5b3bca++;
    // } catch (_0x3d06e3) {
    //     _0x29f86c += 1,
    //     _0x5b3bca++;
    // }
    _0x5b3bca = _0x5b3bca == 0 ? 1 : _0x5b3bca,
        _0x4adbff = _0x36a85e(_0x29f86c * 1 / _0x5b3bca, 2);
    for (var _0x1d6c43, _0x3bf9df = Math['floor'](_0x4adbff / Math['pow'](10, 2 - 1)), _0x2903a8 = _0x17aaa4 + '', _0x2955d = 0, _0x46ac57 = 0, _0x44286c = 0, _0x110b70 = 0, _0x187b0b = 0;_0x187b0b < _0x2903a8['length'];_0x187b0b++)
        try {
            var _0x491582 = parseInt(_0x2903a8['charAt'](_0x187b0b) + '');
            _0x491582 || _0x491582 === 0 ? _0x491582 < _0x3bf9df ? (_0x46ac57++,
                _0x2955d += _0x491582) : (_0x110b70++,
                    _0x44286c += _0x491582) : (_0x110b70++,
                        _0x44286c += _0x3bf9df);
        } catch (_0x137122) {
            _0x110b70++,
                _0x44286c += _0x3bf9df;
        }
    _0x110b70 = _0x110b70 == 0 ? 1 : _0x110b70,
        _0x46ac57 = _0x46ac57 == 0 ? 1 : _0x46ac57,
        _0x1d6c43 = _0x36a85e(_0x44286c * 1 / _0x110b70 - _0x2955d * 1 / _0x46ac57, 2),
        _0x52044a['push'](_0x137a8e(_0x4adbff, !0x0, 2, '0')),
        _0x52044a['push'](_0x137a8e(_0x1d6c43, !0x0, 2, '0'));
    // } catch (_0x1966aa) {
    //     _0x52044a = [],
    //     _0x52044a['push'](_0x17aaa4),
    //     _0x52044a['push'](_0x40a158(_0x5994a9, _0x2329c0[0x25])['join']('')),
    //     _0x52044a['push'](_0x40a158(_0x3a3dac, _0x2329c0[0x25])['join'](''));
    // }
    return _0x52044a['join']('');
}

function _0x32ab4b() {
    var _0x1b33bd = []
        , _0x586ca9 = []
        , _0x276349 = {
            "o": true,
            "l": true,
            "j": true,
            "b": false,
            "a": false,
            "g": _0x61b736,
        };
    // if (_0x28a30e) {
    _0x1b33bd['push'](true) //(_0x2e1af2()),  校验 sessionStorage
    _0x1b33bd['push'](true)//(_0x266a2c()), 校验 'localStorage'
    _0x1b33bd['push'](true)//(!!window['indexedDB']),
    //_0x112b90['body'] ? _0x1b33bd['push'](_0x2fbd48(_0x112b90['body'][_0x2329c0[0x132]])) : _0x1b33bd['push']('undefined'),
    //_0x1b33bd['push'](_0x2fbd48(_0x112b90['body']['addBehavior'])),
    _0x1b33bd['push']('undefined'),
        _0x1b33bd['push']('undefined'),  // _0x2fbd48(window['openDatabase'])
        _0x1b33bd['push'](undefined),  // _0x25d405['cpuClass']
        _0x1b33bd['push']('Win32');  // _0x25d405['platform']
    var _0x6ab2e0;
    if (_0x6ab2e0 = true)
        // try {
        //     var _0x255138 = _0x112b90['createElement']('canvas');
        _0x6ab2e0 = true //!(!_0x255138['getContext'] || !_0x255138['getContext']('2d'));
    // } catch (_0x2be67d) {
    //     _0x6ab2e0 = !0x1;
    // }
    if (_0x6ab2e0)
        // try {
        _0x1b33bd['push']('data:image/png;省略'), // _0x49792c()  Canvas 指纹
            //_0x276349['b'] && _0x1b33bd['push'](_0x50f150());  前面是f，后面不会走
            // } catch (_0x2eaf2c) {
            //     _0x1b33bd['push'](_0x2329c0[0x3d]);
            // }
            _0x1b33bd['push']('ActiveBorder:rgb(0, 0, 0):省略'), //_0x5333c0() 设备指纹识别
            // _0x276349['a'] && _0x586ca9['push'](_0x47a812()),
            _0x586ca9['push']('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36') //(_0x25d405['userAgent']),
    _0x586ca9['push']('zh-CN')//(_0x25d405['language']),
    _0x586ca9['push'](24)//(window['screen']['colorDepth']),

    // _0x276349['o'] && (_0x6ab2e0 = window['screen'] ? [window['screen']['height'], window['screen']['width']] : [0, 0],
    // ('undefined' == typeof _0x6ab2e0 ? 'undefined' : _0x2fbd48(_0x6ab2e0)) !== 'undefined' && _0x586ca9['push'](_0x6ab2e0['join']('x'))),

    _0x6ab2e0 = [1067, 1707]  //[window['screen']['height'], window['screen']['width']] 
    _0x586ca9['push'](_0x6ab2e0['join']('x'))

    _0x586ca9['push'](new Date()['getTimezoneOffset']()),
        _0x586ca9['push'](null)//(_0x25d405['doNotTrack']),
    _0x586ca9['push']('PDF Viewer::Portable 省略');
    // _0x347955 --> _0x46ab48 还是设备指纹收集
    // }
    return _0x6ab2e0 = [],
        _0x276349['g'] ? (_0x6ab2e0['push'](_0x276349['g'](_0x1b33bd['join']('###'))),
            _0x6ab2e0['push'](_0x276349['g'](_0x586ca9['join']('###')))) : (_0x6ab2e0['push'](_0x61b736(_0x1b33bd['join']('###'))),
                _0x6ab2e0['push'](_0x61b736(_0x586ca9['join']('###')))),
        _0x6ab2e0;
}

function _0xd526f8(_0x2f5491) {
    var _0x3426ff = ["v", "fp", "u", "h", "ec", "em", "icp"]
        , _0xfc7848 = '';
    if (null == _0x2f5491 || void 0x0 == _0x2f5491)
        return _0x2f5491;
    if (('undefined' == typeof _0x2f5491 ? 'undefined' : typeof (_0x2f5491)) == ["ob", "je", "ct"]['join']('')) {
        _0xfc7848 += '{';
        for (var _0x24435d = 0;_0x24435d < _0x3426ff['length'];_0x24435d++)
            if (_0x2f5491['hasOwnProperty'](_0x3426ff[_0x24435d])) {
                var _0x10a5b9 = "'" + _0x3426ff[_0x24435d] + "':'"
                    , _0x5d677a = '' + _0x2f5491[_0x3426ff[_0x24435d]];
                _0x5d677a = null == _0x5d677a || void 0x0 == _0x5d677a ? _0x5d677a : _0x5d677a['replace'](/'/g, "\\'")['replace'](/"/g, '"'),
                    _0xfc7848 += _0x10a5b9 + _0x5d677a + "',";
            }
        return _0xfc7848['charAt'](_0xfc7848['length'] - 1) == ',' && (_0xfc7848 = _0xfc7848['substring'](0, _0xfc7848['length'] - 1)),
            _0xfc7848 += '}';
    }
    return null;
}
function _0x536c26(_0x5cc904) {
    if (_0x5cc904 < -128)
        return _0x536c26(128 - (-128 - _0x5cc904));
    if (_0x5cc904 >= -128 && _0x5cc904 <= 127)
        return _0x5cc904;
    if (_0x5cc904 > 127)
        return _0x536c26(-129 + _0x5cc904 - 127);
    throw Error('1001');
}

function _0x465a94(_0x5db5f3) {
    if (null == _0x5db5f3 || _0x5db5f3['length'] == 0)
        return [];
    _0x5db5f3 = new String(_0x5db5f3);
    for (var _0x4b32e2 = [], _0x3171bd = _0x5db5f3['length'] / 2, _0x5dc20a = 0, _0x339775 = 0;_0x339775 < _0x3171bd;_0x339775++) {
        var _0x5db572 = parseInt(_0x5db5f3['charAt'](_0x5dc20a++), 16) << 4
            , _0x2ce51f = parseInt(_0x5db5f3['charAt'](_0x5dc20a++), 16);
        _0x4b32e2[_0x339775] = _0x536c26(_0x5db572 + _0x2ce51f);
    }
    return _0x4b32e2;
}

function _0xc15028(_0x5a0d23) {
    if (null == _0x5a0d23 || void 0x0 == _0x5a0d23)
        return _0x5a0d23;
    _0x5a0d23 = encodeURIComponent(_0x5a0d23);
    for (var _0x5ca780 = [], _0x36f47f = _0x5a0d23['length'], _0x119319 = 0;_0x119319 < _0x36f47f;_0x119319++)
        if (_0x5a0d23['charAt'](_0x119319) == '%') {
            if (!(_0x119319 + 2 < _0x36f47f))
                throw Error('1009');
            _0x5ca780['push'](_0x465a94(_0x5a0d23['charAt'](++_0x119319) + '' + _0x5a0d23['charAt'](++_0x119319))[0x0]);
        } else
            _0x5ca780['push'](_0x5a0d23['charCodeAt'](_0x119319));
    return _0x5ca780;
}

function _0x9de8f6(_0x3b8213) {
    var _0x56f8f2 = [];
    return _0x56f8f2[0x0] = _0x3b8213 >>> 24 & 255,
        _0x56f8f2[0x1] = _0x3b8213 >>> 16 & 255,
        _0x56f8f2[0x2] = _0x3b8213 >>> 8 & 255,
        _0x56f8f2[0x3] = _0x3b8213 & 255,
        _0x56f8f2;
}
var _0x462cba = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"]
function _0xd8336a(_0x38a65d) {
    var _0x5cba0c = [];
    return _0x5cba0c['push'](_0x462cba[_0x38a65d >>> 4 & 15]),
        _0x5cba0c['push'](_0x462cba[_0x38a65d & 15]),
        _0x5cba0c['join']('');
}
var _0x423b4a = [0, 1996959894, 3993919788, 2567524794, 124634137, 1886057615, 3915621685, 2657392035, 249268274, 2044508324, 3772115230, 2547177864, 162941995, 2125561021, 3887607047, 2428444049, 498536548, 1789927666, 4089016648, 2227061214, 450548861, 1843258603, 4107580753, 2211677639, 325883990, 1684777152, 4251122042, 2321926636, 335633487, 1661365465, 4195302755, 2366115317, 997073096, 1281953886, 3579855332, 2724688242, 1006888145, 1258607687, 3524101629, 2768942443, 901097722, 1119000684, 3686517206, 2898065728, 853044451, 1172266101, 3705015759, 2882616665, 651767980, 1373503546, 3369554304, 3218104598, 565507253, 1454621731, 3485111705, 3099436303, 671266974, 1594198024, 3322730930, 2970347812, 795835527, 1483230225, 3244367275, 3060149565, 1994146192, 31158534, 2563907772, 4023717930, 1907459465, 112637215, 2680153253, 3904427059, 2013776290, 251722036, 2517215374, 3775830040, 2137656763, 141376813, 2439277719, 3865271297, 1802195444, 476864866, 2238001368, 4066508878, 1812370925, 453092731, 2181625025, 4111451223, 1706088902, 314042704, 2344532202, 4240017532, 1658658271, 366619977, 2362670323, 4224994405, 1303535960, 984961486, 2747007092, 3569037538, 1256170817, 1037604311, 2765210733, 3554079995, 1131014506, 879679996, 2909243462, 3663771856, 1141124467, 855842277, 2852801631, 3708648649, 1342533948, 654459306, 3188396048, 3373015174, 1466479909, 544179635, 3110523913, 3462522015, 1591671054, 702138776, 2966460450, 3352799412, 1504918807, 783551873, 3082640443, 3233442989, 3988292384, 2596254646, 62317068, 1957810842, 3939845945, 2647816111, 81470997, 1943803523, 3814918930, 2489596804, 225274430, 2053790376, 3826175755, 2466906013, 167816743, 2097651377, 4027552580, 2265490386, 503444072, 1762050814, 4150417245, 2154129355, 426522225, 1852507879, 4275313526, 2312317920, 282753626, 1742555852, 4189708143, 2394877945, 397917763, 1622183637, 3604390888, 2714866558, 953729732, 1340076626, 3518719985, 2797360999, 1068828381, 1219638859, 3624741850, 2936675148, 906185462, 1090812512, 3747672003, 2825379669, 829329135, 1181335161, 3412177804, 3160834842, 628085408, 1382605366, 3423369109, 3138078467, 570562233, 1426400815, 3317316542, 2998733608, 733239954, 1555261956, 3268935591, 3050360625, 752459403, 1541320221, 2607071920, 3965973030, 1969922972, 40735498, 2617837225, 3943577151, 1913087877, 83908371, 2512341634, 3803740692, 2075208622, 213261112, 2463272603, 3855990285, 2094854071, 198958881, 2262029012, 4057260610, 1759359992, 534414190, 2176718541, 4139329115, 1873836001, 414664567, 2282248934, 4279200368, 1711684554, 285281116, 2405801727, 4167216745, 1634467795, 376229701, 2685067896, 3608007406, 1308918612, 956543938, 2808555105, 3495958263, 1231636301, 1047427035, 2932959818, 3654703836, 1088359270, 936918000, 2847714899, 3736837829, 1202900863, 817233897, 3183342108, 3401237130, 1404277552, 615818150, 3134207493, 3453421203, 1423857449, 601450431, 3009837614, 3294710456, 1567103746, 711928724, 3020668471, 3272380065, 1510334235, 755167117]
var _0x2dadf1 = [-9, -84, -50, 59, 115, 102, 57, 125, 94, -15, 15, 2, -72, -98, -79, 38, -56, -49, 76, -26, -117, 60, 90, 9, -107, -12, -71, -100, 63, 42, -18, 28, -120, -11, 33, 45, 79, 92, 37, 97, 4, 58, 98, 84, -97, -88, 95, -104, -13, -89, 78, -90, 119, -66, 13, -5, 29, -116, -4, -81, 27, 40, -59, -43, 85, 48, -74, 109, -64, 26, 67, -33, -115, 0, -37, -102, 88, -48, 127, -86, 41, 105, -2, 122, -42, 112, -94, 81, -31, -65, -101, -14, 65, 49, -67, -114, -103, -87, -19, 104, 66, -73, -34, -78, -45, -27, -109, -108, 47, 61, 86, 43, -54, 25, 64, -35, -44, 53, -112, 36, 73, 89, -82, 51, -32, 39, -83, 80, -85, -111, 12, -58, 103, -76, -46, -127, 34, 1, -99, 14, -57, 110, 106, 93, -52, 11, 113, 20, -106, 75, 62, -69, -39, -55, -119, 126, 114, 123, 10, 77, -121, -8, 74, 21, -93, 17, -61, -21, -105, -126, 18, 124, -17, 52, -10, -77, -24, -22, 120, -95, -25, 96, -110, 22, -23, 69, -125, -128, -47, -38, -1, 3, -20, 100, 68, 101, 5, 117, -122, 44, -51, -36, -41, 24, -80, 30, 82, -63, -40, -92, 91, -6, -53, -124, -62, -28, 111, 19, 50, 108, 70, -68, -29, -75, 99, -91, -60, -70, 71, -118, -3, 83, 87, -7, 32, 55, 31, -123, 121, 107, -113, 46, -30, 118, 54, 23, 116, -16, 7, 6, 35, 16, -96, 56, 72, 8]

function _0x383f63(_0x4c3e70) {
    var _0x5c199f = 4294967295;
    if (null != _0x4c3e70) {
        for (var _0x2c874d = 0;_0x2c874d < _0x4c3e70['length'];_0x2c874d++)
            _0x5c199f = _0x5c199f >>> 8 ^ _0x423b4a[(_0x5c199f ^ _0x4c3e70[_0x2c874d]) & 255];
    }
    if (_0x4c3e70 = _0x9de8f6(_0x5c199f ^ 4294967295),
        _0x5c199f = _0x4c3e70['length'],
        null == _0x4c3e70 || _0x5c199f < 0)
        _0x4c3e70 = new String('');
    else {
        _0x2c874d = [];
        for (var _0x593966 = 0;_0x593966 < _0x5c199f;_0x593966++)
            _0x2c874d['push'](_0xd8336a(_0x4c3e70[_0x593966]));
        _0x4c3e70 = _0x2c874d['join']('');
    }
    return _0x4c3e70;
}
function _0x30fa24(_0x586de6) {
    for (var _0x389ab1 = [], _0x5893ad = 0;_0x5893ad < _0x586de6;_0x5893ad++)
        _0x389ab1[_0x5893ad] = 0;
    return _0x389ab1;
}
function _0x2f41b8(_0x5847b4) {
    var _0x38ed76 = [];
    if (null == _0x5847b4 || void 0x0 == _0x5847b4 || _0x5847b4['length'] == 0)
        return _0x30fa24(64);
    if (_0x5847b4['length'] >= 64) {
        _0x38ed76 = 0;
        var _0x323693 = [];
        if (null != _0x5847b4 && _0x5847b4['length'] != 0) {
            if (_0x5847b4['length'] < 64)
                throw Error('1003');
            for (var _0x512171 = 0;_0x512171 < 64;_0x512171++)
                _0x323693[_0x512171] = _0x5847b4[_0x38ed76 + _0x512171];
        }
        return _0x323693;
    }
    for (_0x323693 = 0;_0x323693 < 64;_0x323693++)
        _0x38ed76[_0x323693] = _0x5847b4[_0x323693 % _0x5847b4['length']];
    return _0x38ed76;
}
function _0x536c26(_0x5cc904) {
    if (_0x5cc904 < -128)
        return _0x536c26(128 - (-128 - _0x5cc904));
    if (_0x5cc904 >= -128 && _0x5cc904 <= 127)
        return _0x5cc904;
    if (_0x5cc904 > 127)
        return _0x536c26(-129 + _0x5cc904 - 127);
    // throw Error('1001');
}
function _0x4e2e28(_0x288eab, _0x452e93) {
    return _0x288eab = _0x536c26(_0x288eab),
        _0x452e93 = _0x536c26(_0x452e93),
        _0x536c26(_0x288eab ^ _0x452e93);
}
function _0x1b169d(_0x4f63e7, _0x1d181d) {
    if (null == _0x4f63e7 || null == _0x1d181d || _0x4f63e7['length'] != _0x1d181d['length'])
        return _0x4f63e7;
    for (var _0x29b03a = [], _0x34196b = 0, _0x5834e1 = _0x4f63e7['length'];_0x34196b < _0x5834e1;_0x34196b++)
        _0x29b03a[_0x34196b] = _0x4e2e28(_0x4f63e7[_0x34196b], _0x1d181d[_0x34196b]);
    return _0x29b03a;
}
function _0x578b4e(_0x4d38e9, _0x14ffe4, _0x2b8b68, _0x67426, _0x1ac758) {
    if (null == _0x4d38e9 || _0x4d38e9['length'] == 0)
        return _0x2b8b68;
    if (null == _0x2b8b68)
        throw Error('1004');
    if (_0x4d38e9['length'] < _0x1ac758)
        throw Error('1003');
    for (var _0x5652b9 = 0;_0x5652b9 < _0x1ac758;_0x5652b9++)
        _0x2b8b68[_0x67426 + _0x5652b9] = _0x4d38e9[_0x14ffe4 + _0x5652b9];
    return _0x2b8b68;
}
function _0x3e7a59(_0x28d0b0, _0x23b489) {
    return _0x536c26(_0x28d0b0 + _0x23b489);
}
function _0x54b400(_0x508737) {
    // if (null == _0x508737)
    //     return null;
    // 大坑
    for (var _0x3f400f = [], _0x4a597d = 0, _0x1c364b = _0x508737['length'];_0x4a597d < _0x1c364b;_0x4a597d++) {
        var _0x5658f6 = _0x508737[_0x4a597d];
        _0x3f400f[_0x4a597d] = _0x2dadf1[(_0x5658f6 >>> 4 & 15) * 16 + (_0x5658f6 & 15)];
    }
    return _0x3f400f;
}

function _0x570a3a(_0x10a46c, _0x1bb04c, _0x5bd449) {
    var _0x221991 = ["2", "4", "0", "a", "Y", "H", "i", "Q", "x", "L", "\\", "Z", "u", "f", "V", "l", "g", "8", "s", "P", "M", "R", "6", "d", "G", "k", "X", "v", "O", "/", "C", "b", "w", "9", "W", "D", "j", "1", "E", "T", "y", "I", "S", "c", "m", "e", "o", "J", "z", "3", "7", "q", "t", "h", "B", "r", "U", "+", "K", "N", "A", "5", "p", "n"]
        , _0x9b46d0 = 'F'
        , _0x2d9ee6 = [];
    if (_0x5bd449 == 1) {
        _0x5bd449 = _0x10a46c[_0x1bb04c];
        var _0x2008c5 = 0;
        _0x2d9ee6['push'](_0x221991[_0x5bd449 >>> 2 & 63]),
            _0x2d9ee6['push'](_0x221991[(_0x5bd449 << 4 & 48) + (_0x2008c5 >>> 4 & 15)]),
            _0x2d9ee6['push'](_0x9b46d0),
            _0x2d9ee6['push'](_0x9b46d0);
    } else {
        if (_0x5bd449 == 2)
            _0x5bd449 = _0x10a46c[_0x1bb04c],
                _0x2008c5 = _0x10a46c[_0x1bb04c + 1],
                _0x10a46c = 0,
                _0x2d9ee6['push'](_0x221991[_0x5bd449 >>> 2 & 63]),
                _0x2d9ee6['push'](_0x221991[(_0x5bd449 << 4 & 48) + (_0x2008c5 >>> 4 & 15)]),
                _0x2d9ee6['push'](_0x221991[(_0x2008c5 << 2 & 60) + (_0x10a46c >>> 6 & 3)]),
                _0x2d9ee6['push'](_0x9b46d0);
        else {
            // if (_0x5bd449 != 3)
            //     throw Error(_0x2329c0[0x71]);
            _0x5bd449 = _0x10a46c[_0x1bb04c],
                _0x2008c5 = _0x10a46c[_0x1bb04c + 1],
                _0x10a46c = _0x10a46c[_0x1bb04c + 2],
                _0x2d9ee6['push'](_0x221991[_0x5bd449 >>> 2 & 63]),
                _0x2d9ee6['push'](_0x221991[(_0x5bd449 << 4 & 48) + (_0x2008c5 >>> 4 & 15)]),
                _0x2d9ee6['push'](_0x221991[(_0x2008c5 << 2 & 60) + (_0x10a46c >>> 6 & 3)]),
                _0x2d9ee6['push'](_0x221991[_0x10a46c & 63]);
        }
    }
    return _0x2d9ee6['join']('');
}

module.exports = function _0x163da2() {
    // _0x597998(),
    // window[_0x303d65] = null;

    var _0x5dc2cd = {};
    _0x5dc2cd['v'] = 'v1.1';

    var _0x54721f = !0x0
        , _0x4c0002 = _0x5dc2cd
        , _0x5e3ec3 = null //_0x2d4759();
    _0x5e3ec3 && (_0x4c0002['icp'] = _0x5e3ec3),
        _0x5e3ec3 = null,
        _0x4c0002['h'] = 'dun.163.com';
    var _0x48b38c = new Date().getTime() + 900000  //new window['Date']()['getTime']() + 900000
        , _0x141df5 = _0x48b38c + 2592000000;
    _0x4c0002['u'] = _0x2e76f4(3) + _0x48b38c + _0x2e76f4(3);
    // try {
    var _0x5d9f90 = {};
    _0x5d9f90['b'] = !0x1,
        _0x5d9f90['a'] = !0x1;
    var _0x107cac = _0x32ab4b(_0x5d9f90);

    //null != _0x107cac && void 0x0 != _0x107cac && _0x107cac['length'] > 0  --> true
    // null != _0x107cac && void 0x0 != _0x107cac && _0x107cac['length'] > 0 ? _0x4c0002['fp'] = _0x107cac['join'](',') : (_0x4c0002['fp'] = _0x2ad464('0', 10),
    // _0x4c0002[_0x2329c0[0xa2]] = _0x2329c0[0x2c],
    // _0x54721f = !0x1);

    _0x4c0002['fp'] = _0x107cac['join'](',')
    // } catch (_0x9d81ce) {
    //     _0x4c0002['fp'] = _0x2ad464('0', 10),
    //     _0x4c0002[_0x2329c0[0xa2]] = _0x2329c0[0x2c],
    //     _0x54721f = !0x1;
    // }
    // try {

    var _0x27e732 = _0x5e3ec3 = _0xd526f8(_0x4c0002);
    // if (_0x4c0002 = '14731255234d414cF91356d684E4E8F5F56c8f1bc',
    // null == _0x4c0002 || void 0x0 == _0x4c0002)
    //     throw Error('1008');
    _0x4c0002 = '14731255234d414cF91356d684E4E8F5F56c8f1bc'
    null != _0x27e732 && void 0x0 != _0x27e732 || (_0x27e732 = ''),
        _0x107cac = _0x27e732;
    var _0x2900ae = _0x383f63(_0xc15028(_0x27e732))  //null == _0x27e732 ? [] : _0xc15028(_0x27e732)
        , _0x396bfe = _0xc15028(_0x107cac + _0x2900ae)
        , _0xc835cf = _0xc15028(_0x4c0002);
    null == _0x396bfe && (_0x396bfe = []),
        _0x2900ae = [];
    for (var _0x48596a = 0;_0x48596a < 4;_0x48596a++) {
        var _0x236e60 = Math['random']() * 256;
        _0x236e60 = Math['floor'](_0x236e60),
            _0x2900ae[_0x48596a] = _0x536c26(_0x236e60);
    }
    if (_0xc835cf = _0x2f41b8(_0xc835cf),
        _0xc835cf = _0x1b169d(_0xc835cf, _0x2f41b8(_0x2900ae)),
        _0x48596a = _0xc835cf = _0x2f41b8(_0xc835cf),
        _0x236e60 = _0x396bfe,
        null == _0x236e60 || void 0x0 == _0x236e60 || _0x236e60['length'] == 0)
        var _0x1a02ac = _0x30fa24(64);
    else {
        var _0x251daa = _0x236e60['length']
            , _0x4cc934 = _0x251daa % 64 <= 64 - 4 ? 64 - _0x251daa % 64 - 4 : 64 * 2 - _0x251daa % 64 - 4;
        _0x396bfe = [],
            _0x578b4e(_0x236e60, 0, _0x396bfe, 0, _0x251daa);
        for (var _0x4b2a2e = 0;_0x4b2a2e < _0x4cc934;_0x4b2a2e++)
            _0x396bfe[_0x251daa + _0x4b2a2e] = 0;
        var _0x1eb045 = _0x9de8f6(_0x251daa);
        _0x578b4e(_0x1eb045, 0, _0x396bfe, _0x251daa + _0x4cc934, 4),
            _0x1a02ac = _0x396bfe;
    }
    if (_0x251daa = _0x1a02ac,
        null == _0x251daa || _0x251daa['length'] % 64 != 0)
        throw Error('1005');
    _0x1a02ac = [];
    for (var _0x2c46fa = 0, _0xceede3 = _0x251daa['length'] / 64, _0xb6380c = 0;_0xb6380c < _0xceede3;_0xb6380c++) {
        _0x1a02ac[_0xb6380c] = [];
        for (var _0x4c4156 = 0;_0x4c4156 < 64;_0x4c4156++)
            _0x1a02ac[_0xb6380c][_0x4c4156] = _0x251daa[_0x2c46fa++];
    }
    _0x2c46fa = [],
        _0x578b4e(_0x2900ae, 0, _0x2c46fa, 0, 4);
    for (var _0x16278c = _0x1a02ac['length'], _0x3f0082 = 0;_0x3f0082 < _0x16278c;_0x3f0082++) {
        var _0xa48578 = _0x1a02ac[_0x3f0082];
        if (null == _0xa48578)
            var _0x4d2046 = null;
        else {
            var _0x5a75ec = _0x536c26(37);
            _0xceede3 = [];
            for (var _0x57aefd = _0xa48578['length'], _0xc9a70b = 0;_0xc9a70b < _0x57aefd;_0xc9a70b++)
                _0xceede3['push'](_0x4e2e28(_0xa48578[_0xc9a70b], _0x5a75ec));
            _0x4d2046 = _0xceede3;
        }
        if (_0xceede3 = _0x4d2046,
            null == _0xceede3)
            var _0x5a16a0 = null;
        else {
            var _0xd07615 = _0x536c26(35);
            _0xb6380c = [];
            for (var _0x4c7e6c = _0xceede3['length'], _0x606cde = 0;_0x606cde < _0x4c7e6c;_0x606cde++)
                _0xb6380c['push'](_0x4e2e28(_0xceede3[_0x606cde], _0xd07615--));
            _0x5a16a0 = _0xb6380c;
        }
        if (_0xceede3 = _0x5a16a0,
            null == _0xceede3)
            var _0x3e2f2a = null;
        else {
            var _0x1ede42 = _0x536c26(-44);
            _0xb6380c = [];
            for (var _0x2cda63 = _0xceede3['length'], _0x2876b5 = 0;_0x2876b5 < _0x2cda63;_0x2876b5++)
                _0xb6380c['push'](_0x3e7a59(_0xceede3[_0x2876b5], _0x1ede42++));
            _0x3e2f2a = _0xb6380c;
        }
        var _0x5eb6b6 = _0x1b169d(_0x3e2f2a, _0xc835cf);
        if (_0xceede3 = _0x5eb6b6,
            _0xb6380c = _0x48596a,
            null == _0xceede3)
            var _0x1fae1e = null;
        else {
            if (null == _0xb6380c)
                _0x1fae1e = _0xceede3;
            else {
                _0x4c4156 = [];
                for (var _0x42334c = _0xb6380c['length'], _0x2b7de4 = 0, _0x5e896c = _0xceede3['length'];_0x2b7de4 < _0x5e896c;_0x2b7de4++)
                    _0x4c4156[_0x2b7de4] = _0x536c26(_0xceede3[_0x2b7de4] + _0xb6380c[_0x2b7de4 % _0x42334c]);
                _0x1fae1e = _0x4c4156;
            }
        }
        _0x5eb6b6 = _0x1b169d(_0x1fae1e, _0x48596a);
        var _0x5f5e0e = _0x54b400(_0x5eb6b6);
        _0x5f5e0e = _0x54b400(_0x5f5e0e),
            _0x578b4e(_0x5f5e0e, 0, _0x2c46fa, _0x3f0082 * 64 + 4, 64),
            _0x48596a = _0x5f5e0e;
    }
    if (null == _0x2c46fa || void 0x0 == _0x2c46fa)
        var _0x13432a = null;
    else {
        if (_0x2c46fa['length'] == 0)
            _0x13432a = '';
        else {
            var _0x3039ac = 3;
            // try {
            _0x16278c = [];
            for (var _0x2c5385 = 0;_0x2c5385 < _0x2c46fa['length'];) {
                if (!(_0x2c5385 + _0x3039ac <= _0x2c46fa['length'])) {
                    _0x16278c['push'](_0x570a3a(_0x2c46fa, _0x2c5385, _0x2c46fa['length'] - _0x2c5385));
                    break;
                }
                _0x16278c['push'](_0x570a3a(_0x2c46fa, _0x2c5385, _0x3039ac)),
                    _0x2c5385 += _0x3039ac;
            }
            _0x13432a = _0x16278c['join']('');
            // } catch (_0xea1630) {
            //     throw Error(_0x2329c0[0x71]);
            // }
        }
    }
    _0x5e3ec3 = _0x13432a;
    // console.log(_0x13432a)
    // console.log(_0x13432a.length)  // 我的浏览器固定长度为176
    // 到这里基本上就结束了，后面的都很简单

    // } catch (_0x1d7611) {
    //     var _0xb20d7b = {};
    //     _0xb20d7b['ec'] = '2',
    //     _0xb20d7b['em'] = _0x1d7611['message'],
    //     (_0x5e3ec3 = _0xd526f8(_0xb20d7b),
    //     _0x54721f = !0x1);
    // }
    _0x5e3ec3 = _0x5e3ec3 + ':' + _0x48b38c;
    return _0x5e3ec3

    // _0x54721f = _0x167e5f,
    // _0x13432a = _0x5e3ec3,
    // _0x3039ac = _0x199e85(_0x54721f),
    // null !== _0x3039ac && void 0x0 !== _0x3039ac && _0x3039ac !== '' || _0x38465d(_0x54721f, _0x13432a, !0x1),
    // window[_0x303d65] = _0x5e3ec3,
    // window['setTimeout'] && window['setTimeout'](_0x163da2, _0x507297);
}

