const _0x56a8 = function (_0x46a743, _0x26ad85) {
    _0x46a743 = _0x46a743 - 0x110;
    let _0x217b6a = _0x5e04[_0x46a743];
    return _0x217b6a;
};
const _0x273947 = _0x56a8;
(function (_0x24d0df, _0x39d901) {
    const _0x4a928c = _0x56a8;
    while (!![]) {
        try {
            const _0x1d9422 = -parseInt(_0x4a928c(0x16e)) * parseInt(_0x4a928c(0x169)) + parseInt(_0x4a928c(0x19a)) * parseInt(_0x4a928c(0x13e)) + parseInt(_0x4a928c(0x14c)) * -parseInt(_0x4a928c(0x133)) + -parseInt(_0x4a928c(0x193)) * parseInt(_0x4a928c(0x136)) + parseInt(_0x4a928c(0x174)) * -parseInt(_0x4a928c(0x115)) + -parseInt(_0x4a928c(0x120)) + -parseInt(_0x4a928c(0x11e)) * -parseInt(_0x4a928c(0x17c));
            if (_0x1d9422 === _0x39d901) break;
            else _0x24d0df['push'](_0x24d0df['shift']());
        } catch (_0xed8d01) {
            _0x24d0df['push'](_0x24d0df['shift']());
        }
    }
}(_0x5e04, 0xa12af));
const _0x368ed9 = function () {
        let _0x43e929 = !![];
        return function (_0x3fc7ce, _0x15c64e) {
            const _0x77e2dd = _0x43e929 ? function () {
                const _0x391545 = _0x56a8;
                if (_0x15c64e) {
                    const _0x50cbb0 = _0x15c64e[_0x391545(0x143)](_0x3fc7ce, arguments);
                    return _0x15c64e = null, _0x50cbb0;
                }
            } : function () {};
            return _0x43e929 = ![], _0x77e2dd;
        };
    }(),
    _0x1d1953 = _0x368ed9(this, function () {
        const _0x3e2101 = function () {
            const _0x4b508e = _0x56a8,
                _0x26a35e = _0x3e2101['constructor'](_0x4b508e(0x161))()[_0x4b508e(0x159)](_0x4b508e(0x18f));
            return !_0x26a35e['test'](_0x1d1953);
        };
        return _0x3e2101();
    });
_0x1d1953();
const _0x8d4cb6 = function () {
        let _0x7e46e2 = !![];
        return function (_0x5c424b, _0x4bb2be) {
            const _0x10f864 = _0x7e46e2 ? function () {
                const _0x58c389 = _0x56a8;
                if (_0x4bb2be) {
                    const _0x364cef = _0x4bb2be[_0x58c389(0x143)](_0x5c424b, arguments);
                    return _0x4bb2be = null, _0x364cef;
                }
            } : function () {};
            return _0x7e46e2 = ![], _0x10f864;
        };
    }(),
    _0x1d2fec = _0x8d4cb6(this, function () {
        const _0x83326c = _0x56a8,
            _0xb06b2f = function () {
                const _0x89ca6a = _0x56a8;
                let _0x4a3fb5;
                try {
                    _0x4a3fb5 = Function(_0x89ca6a(0x188) + _0x89ca6a(0x15b) + ');')();
                } catch (_0x599ea3) {
                    _0x4a3fb5 = window;
                }
                return _0x4a3fb5;
            },
            _0x32fa3a = _0xb06b2f(),
            _0x50e4c9 = _0x32fa3a[_0x83326c(0x160)] = _0x32fa3a['console'] || {},
            _0x106cf0 = [_0x83326c(0x14f), 'warn', 'info', _0x83326c(0x195), _0x83326c(0x18e), _0x83326c(0x151), 'trace'];
        for (let _0x5f0577 = 0x0; _0x5f0577 < _0x106cf0[_0x83326c(0x16f)]; _0x5f0577++) {
            const _0x5ce102 = _0x8d4cb6[_0x83326c(0x159)][_0x83326c(0x19b)][_0x83326c(0x150)](_0x8d4cb6),
                _0x1b1919 = _0x106cf0[_0x5f0577],
                _0x377a18 = _0x50e4c9[_0x1b1919] || _0x5ce102;
            _0x5ce102['__proto__'] = _0x8d4cb6[_0x83326c(0x150)](_0x8d4cb6), _0x5ce102[_0x83326c(0x15a)] = _0x377a18[_0x83326c(0x15a)][_0x83326c(0x150)](_0x377a18), _0x50e4c9[_0x1b1919] = _0x5ce102;
        }
    });
_0x1d2fec();
let removeSelector, addition = 'append',
    provider, fieldData, animationIn = 'animate__fadeIn',
    animationOut = _0x273947(0x189),
    hideAfter = 0x3c,
    opacityValue = 0xff,
    messagesLimit = 0x14,
    hideBackground = ![],
    totalMessages = 0x0;

// Авто-скрытие чата при неактивности
let chatInactivityTimer = null;
const CHAT_IDLE_MS = 3000;
const CHAT_CONTAINER_SELECTOR = '.main-container';

function setChatHidden(_0x6e5c50) {
    const _0x2e7b14 = $(CHAT_CONTAINER_SELECTOR);
    if (!_0x2e7b14 || !_0x2e7b14.length) return;
    _0x2e7b14.toggleClass('chat-hidden', !!_0x6e5c50);
}

function markChatActivity() {
    setChatHidden(![]);
    if (chatInactivityTimer) clearTimeout(chatInactivityTimer);
    chatInactivityTimer = setTimeout(function () {
        setChatHidden(!![]);
    }, CHAT_IDLE_MS);
}
window['addEventListener'](_0x273947(0x19d), function (_0x3ae73a) {
    parseEvent(_0x3ae73a);
}), window['addEventListener'](_0x273947(0x130), function (_0x29ee37) {
    const _0x483a48 = _0x273947;
    fieldData = _0x29ee37[_0x483a48(0x138)][_0x483a48(0x127)], hideAfter = fieldData[_0x483a48(0x185)], themeCheckbox = fieldData['themeCheckbox'], hideBackground = fieldData[_0x483a48(0x129)];
    let _0x41d658 = _0x483a48(0x164);
    switch (fieldData['messageDirection']) {
        case _0x483a48(0x164):
            _0x41d658 = 'left';
            break;
        case 'right':
            _0x41d658 = _0x483a48(0x16a);
            break;
        case _0x483a48(0x12b):
            _0x41d658 = _0x483a48(0x12b);
            break;
        default:
            _0x41d658 = 'left';
    }
    $(_0x483a48(0x177))[_0x483a48(0x17f)](_0x41d658 + _0x483a48(0x197)), fetch(_0x483a48(0x14b) + _0x29ee37[_0x483a48(0x138)][_0x483a48(0x132)]['id'] + '/')[_0x483a48(0x16b)](_0x213292 => _0x213292['json']())[_0x483a48(0x16b)](_0x4a9edd => {
        const _0x5914a8 = _0x483a48;
        provider = _0x4a9edd[_0x5914a8(0x157)];
    }), removeSelector = _0x483a48(0x128) + (messagesLimit + 0x1) + ')';

    // Если нет новых сообщений — скрыть через 3 секунды
    markChatActivity();
});
const SUB_EVENTS = {
        'GIFT': 0x0,
        'SUB': 0x1
    },
    parseEvent = _0xeb9443 => {
        const _0x3680cd = _0x273947;
        if (_0xeb9443[_0x3680cd(0x138)]['event'][_0x3680cd(0x15c)] === _0x3680cd(0x142)) {
            widgetButtonActions(_0xeb9443['detail'][_0x3680cd(0x140)][_0x3680cd(0x158)]);
            return;
        }
        if (_0xeb9443[_0x3680cd(0x138)]['listener'] === 'delete-message') {
            const _0x46dff5 = _0xeb9443['detail'][_0x3680cd(0x140)]['msgId'];
            $(_0x3680cd(0x15d) + _0x46dff5 + _0x3680cd(0x14a))[_0x3680cd(0x187)](_0x3680cd(0x114));
            return;
        }
        if (_0xeb9443['detail'][_0x3680cd(0x15c)] === _0x3680cd(0x175)) {
            const _0x5006df = _0xeb9443[_0x3680cd(0x138)]['event'][_0x3680cd(0x125)];
            $(_0x3680cd(0x144) + _0x5006df + _0x3680cd(0x14a))[_0x3680cd(0x187)]('Сообщение\x20удалено');
            return;
        }
        let _0x1629ee = _0xeb9443['detail'][_0x3680cd(0x140)]['data'];
        const _0x1d92fb = _0xeb9443['detail'][_0x3680cd(0x140)];
        if (_0xeb9443['detail'][_0x3680cd(0x15c)][_0x3680cd(0x11d)]('follower')) {
            addFollowEvent(_0xeb9443[_0x3680cd(0x138)][_0x3680cd(0x140)][_0x3680cd(0x145)]);
            return;
        }
        if (_0xeb9443[_0x3680cd(0x138)][_0x3680cd(0x15c)] !== _0x3680cd(0x18b)) return;
        messageEvent(_0x1629ee);
    },
    widgetButtonActions = _0x4c571e => {
        const _0x5dff92 = _0x273947,
            _0x3a9f07 = switchMessageData(_0x4c571e);
        if (_0x3a9f07 && _0x3a9f07[_0x5dff92(0x18b)] && _0x3a9f07[_0x5dff92(0x18b)]['length'] === 0x0) return;
        if (_0x3a9f07 && _0x3a9f07[_0x5dff92(0x140)] && _0x3a9f07[_0x5dff92(0x140)] === _0x5dff92(0x113)) {
            emulateFollowEvent(_0x3a9f07[_0x5dff92(0x145)]);
            return;
        }
        emulateMessage(_0x3a9f07);
        return;
    },
    emulateFollowEvent = _0x49523f => {
        const _0x5ce959 = _0x273947;
        let _0x454b52 = new CustomEvent(_0x5ce959(0x19d), {
            'detail': {
                'listener': _0x5ce959(0x112),
                'event': {
                    'avatar': _0x5ce959(0x17b),
                    'displayName': _0x49523f['name'],
                    'providerId': _0x5ce959(0x12a),
                    'name': _0x5ce959(0x146),
                    '_id': '69d3bd78f4f4c1bf192da96b',
                    'sessionTop': ![],
                    'type': _0x5ce959(0x111),
                    'originalEventName': _0x5ce959(0x112)
                }
            }
        });
        window[_0x5ce959(0x110)](_0x454b52);
    },
    emulateMessage = _0x280671 => {
        const _0x1aff20 = _0x273947;
        let _0x4f56df = new CustomEvent(_0x1aff20(0x19d), {
            'detail': {
                'listener': _0x1aff20(0x18b),
                'event': {
                    'service': 'twitch',
                    'data': {
                        'time': Date['now'](),
                        'tags': {
                            'badge-info': '',
                            'badges': [],
                            'color': '#5B99FF',
                            'display-name': _0x1aff20(0x15e),
                            'emotes': '',
                            'flags': '',
                            'first-msg': _0x280671[_0x1aff20(0x173)],
                            'id': '916cea05-fcf3-47cf-b91e-236a03e358f3',
                            'mod': _0x280671['mod'],
                            'room-id': _0x1aff20(0x182),
                            'subscriber': _0x280671[_0x1aff20(0x163)],
                            'tmi-sent-ts': _0x1aff20(0x165),
                            'turbo': '0',
                            'user-id': _0x1aff20(0x13a),
                            'user-type': _0x280671[_0x1aff20(0x12e)]
                        },
                        'nick': _0x280671[_0x1aff20(0x145)],
                        'userId': _0x1aff20(0x168),
                        'displayName': _0x280671[_0x1aff20(0x145)],
                        'displayColor': _0x1aff20(0x117),
                        'badges': _0x280671[_0x1aff20(0x11a)],
                        'channel': _0x280671[_0x1aff20(0x145)],
                        'text': _0x280671['message'],
                        'isAction': !0x1,
                        'emotes': [],
                        'msgId': _0x1aff20(0x170)
                    },
                    'renderedText': _0x1aff20(0x15e)
                }
            }
        });
        window[_0x1aff20(0x110)](_0x4f56df);
    },
    EVENT_TYPES = {
        'testMessage': 'testMessage',
        'testFollowerEvent': 'testFollowerEvent'
    },
    switchMessageData = _0x3427d2 => {
        const _0x3b95f2 = _0x273947,
            _0x2d71fb = {
                'message': '',
                'name': '',
                'badge': '',
                'mod': '0',
                'subscriber': '0',
                'userType': '',
                'badges': {}
            },
            _0x30d5e5 = _0x3b95f2(0x17e),
            _0x3233bb = [{
                'isEmote': !![],
                'text': _0x30d5e5 + _0x30d5e5 + _0x30d5e5
            }, {
                'isEmote': ![],
                'text': _0x3b95f2(0x180)
            }, {
                'isEmote': ![],
                'text': _0x3b95f2(0x153)
            }, {
                'isEmote': ![],
                'text': _0x3b95f2(0x178)
            }],
            _0x44cf56 = _0x3233bb[getRandomInt(0x0, _0x3233bb[_0x3b95f2(0x16f)] - 0x1)];
        switch (_0x3427d2) {
            case _0x3b95f2(0x184): {
                if (_0x44cf56['isEmote']) {
                    addMessage('aurora.project', _0x44cf56['text'], '', '', totalMessages);
                    return;
                } else return {
                    'message': _0x44cf56[_0x3b95f2(0x187)],
                    'name': _0x3b95f2(0x181),
                    'badge': '',
                    'userType': '',
                    'subscriber': '0',
                    'badges': []
                };
            }
            case _0x3b95f2(0x139):
                return {
                    'event': _0x3b95f2(0x113), 'name': _0x3b95f2(0x11c)
                };
            case 'testAll':
                testAllMessages();
                break;
        }
        return _0x2d71fb;
    },
    testAllMessages = _0x79f94a => {
        const _0x342938 = _0x273947;
        Object[_0x342938(0x116)](EVENT_TYPES)[_0x342938(0x131)](_0x5742be => {
            widgetButtonActions(_0x5742be);
        });
    },
    messageEvent = _0x91f1a9 => {
        const _0x40b204 = _0x273947;
        let _0x102ba5 = attachEmotes(_0x91f1a9),
            _0x161266 = '',
            _0x5f4ff5;
        provider === _0x40b204(0x18c) && _0x91f1a9['badges'][_0x40b204(0x137)]({
            'url': _0x91f1a9[_0x40b204(0x176)]
        });
        let _0x1f8f16 = _0x91f1a9[_0x40b204(0x192)];
        addMessage(_0x1f8f16, _0x102ba5, parseUserType(_0x91f1a9), _0x91f1a9[_0x40b204(0x125)], _0x91f1a9[_0x40b204(0x135)]);
    },
    parseUserType = _0x3e64d1 => {
        const _0x44eb58 = _0x273947;
        return _0x44eb58(0x111);
    },
    attachEmotes = _0x36ed68 => {
        const _0x18731e = _0x273947;
        let _0x59039f = html_encode(_0x36ed68['text']),
            _0x2d7565 = _0x36ed68[_0x18731e(0x14e)];
        return typeof _0x36ed68[_0x18731e(0x12c)] !== _0x18731e(0x162) && (typeof _0x36ed68[_0x18731e(0x12c)][_0x18731e(0x134)] !== _0x18731e(0x162) && (typeof _0x36ed68[_0x18731e(0x12c)]['media'][_0x18731e(0x16c)] !== _0x18731e(0x162) && (_0x59039f = _0x36ed68['text'] + _0x18731e(0x11f) + _0x36ed68['attachment'][_0x18731e(0x134)]['image'][_0x18731e(0x16d)] + '\x22>'))), _0x59039f['replace'](/([^\s]*)/gi, function (_0x455ccc, _0x5b2a49) {
            const _0x3d8dec = _0x18731e;
            let _0x55f829 = _0x2d7565['filter'](_0x1282ed => {
                const _0x57e6ba = _0x56a8;
                return html_encode(_0x1282ed[_0x57e6ba(0x145)]) === _0x5b2a49;
            });
            if (typeof _0x55f829[0x0] !== _0x3d8dec(0x162)) {
                let _0x59b19f = _0x55f829[0x0][_0x3d8dec(0x194)][0x2];
                if (provider === 'twitch') return _0x3d8dec(0x149) + _0x59b19f + '\x22/>';
                else {
                    typeof _0x55f829[0x0][_0x3d8dec(0x123)] === _0x3d8dec(0x162) && (_0x55f829[0x0][_0x3d8dec(0x123)] = {
                        'x': 0x0,
                        'y': 0x0
                    });
                    let _0x2408dd = parseInt(_0x55f829[0x0][_0x3d8dec(0x123)]['x']),
                        _0xabae06 = parseInt(_0x55f829[0x0][_0x3d8dec(0x123)]['y']),
                        _0x37028c = _0x3d8dec(0x171),
                        _0xcde9b8 = _0x3d8dec(0x15f);
                    return provider === _0x3d8dec(0x18c) && (_0x55f829[0x0][_0x3d8dec(0x123)][_0x3d8dec(0x166)] && (_0x37028c = _0x55f829[0x0][_0x3d8dec(0x123)]['width'] + 'px'), _0x55f829[0x0][_0x3d8dec(0x123)]['height'] && (_0xcde9b8 = _0x55f829[0x0][_0x3d8dec(0x123)][_0x3d8dec(0x11b)] + 'px')), _0x3d8dec(0x183) + _0x37028c + _0x3d8dec(0x152) + _0xcde9b8 + _0x3d8dec(0x13f) + _0x59b19f + ');\x20background-position:\x20-' + _0x2408dd + _0x3d8dec(0x179) + _0xabae06 + _0x3d8dec(0x14d);
                }
            } else return _0x5b2a49;
        });
    },
    html_encode = _0x489629 => {
        const _0x334ea5 = _0x273947;
        return _0x489629[_0x334ea5(0x118)](/[<>"^]/g, function (_0x5bed41) {
            return '&#' + _0x5bed41['charCodeAt'](0x0) + ';';
        });
    };

function getRandomInt(_0x3b65a3 = 0x0, _0x1ee58f = 0x64) {
    const _0x312697 = _0x273947;
    return Math['round'](Math[_0x312697(0x198)]() * (_0x1ee58f - _0x3b65a3) + _0x3b65a3);
}
const dividerHtml = _0x29e269 => _0x273947(0x13c) + _0x29e269 + 's\x22\x20width=\x225\x22\x20height=\x225\x22\x20viewBox=\x220\x200\x205\x205\x22\x20fill=\x22none\x22\x20xmlns=\x22http://www.w3.org/2000/svg\x22>\x0a<path\x20d=\x22M2.07\x204.17C1.51\x204.17\x201.02\x203.97\x200.6\x203.57C0.2\x203.15\x200\x202.66\x200\x202.1C0\x201.52\x200.2\x201.03\x200.6\x200.630001C1.02\x200.21\x201.51\x200\x202.07\x200C2.65\x200\x203.14\x200.21\x203.54\x200.630001C3.94\x201.03\x204.14\x201.52\x204.14\x202.1C4.14\x202.66\x203.94\x203.15\x203.54\x203.57C3.14\x203.97\x202.65\x204.17\x202.07\x204.17Z\x22\x20fill=\x22white\x22/>\x0a</svg>',
    generateElemForMsg = (_0x4e4f4d, _0x28686b, _0xc0582c, _0x151a86, _0x5c41c0) => {
        const _0x4ee33f = _0x273947;
        totalMessages += 0x1;
        fieldData['messageDirection'] === 'right' ? _0x4e4f4d = _0x4e4f4d[_0x4ee33f(0x16f)] > 0xc ? _0x4e4f4d[_0x4ee33f(0x17a)](0x0, 0xc) + '...' : _0x4e4f4d : _0x4e4f4d = _0x4e4f4d['length'] > 0x1a ? _0x4e4f4d[_0x4ee33f(0x17a)](0x0, 0x1a) + _0x4ee33f(0x141) : _0x4e4f4d;
        const _0x53dff8 = $[_0x4ee33f(0x148)]('\x0a\x20\x20<div\x20class=\x22msg\x20' + animationIn + _0x4ee33f(0x147) + _0xc0582c + '\x20' + (hideBackground && 'msgOff') + _0x4ee33f(0x121) + _0x151a86 + _0x4ee33f(0x13b) + _0x5c41c0 + '\x22\x20id=\x22msg-' + totalMessages + _0x4ee33f(0x190) + (_0x4e4f4d[_0x4ee33f(0x16f)] > 0x1a ? _0x4e4f4d['slice'](0x0, 0x1a) + _0x4ee33f(0x141) : _0x4e4f4d) + _0x4ee33f(0x124) + _0x28686b + _0x4ee33f(0x19c));
        return _0x53dff8;
    },
    generateElemForFollow = _0x417a68 => {
        const _0x31b2b0 = _0x273947;
        totalMessages += 0x1;
        const _0x1c42b0 = $[_0x31b2b0(0x148)](_0x31b2b0(0x196) + animationIn + _0x31b2b0(0x147) + (hideBackground && _0x31b2b0(0x129)) + _0x31b2b0(0x199) + totalMessages + _0x31b2b0(0x13d) + (_0x417a68[_0x31b2b0(0x16f)] > 0xc ? _0x417a68['slice'](0x0, 0xc) + _0x31b2b0(0x141) : _0x417a68) + _0x31b2b0(0x17d));
        return _0x1c42b0;
    },
    addMessage = (_0x4a510a, _0x219737, _0x5ab54f, _0x569f82, _0x4a811e) => {
        const _0x6f2c5c = generateElemForMsg(_0x4a510a, _0x219737, _0x5ab54f, _0x569f82, _0x4a811e);
        addNewRow(_0x6f2c5c);
        return;
    },
    addFollowEvent = _0x32ecac => {
        const _0x4cff82 = generateElemForFollow(_0x32ecac);
        addNewRow(_0x4cff82);
        return;
    },
    addNewRow = _0x2ce02d => {
        const _0x494813 = _0x273947;
        markChatActivity();
        hideAfter !== 0x3e7 ? $(_0x2ce02d)['appendTo'](_0x494813(0x177))[_0x494813(0x122)](hideAfter * 0x3e8)[_0x494813(0x172)](function () {
            const _0x4200b3 = _0x494813;
            $(this)[_0x4200b3(0x126)](animationIn)['addClass'](animationOut)[_0x4200b3(0x122)](0x3e8)[_0x4200b3(0x172)](function () {
                $(this)['remove']();
            })['dequeue']();
        }) : $(_0x2ce02d)[_0x494813(0x191)](_0x494813(0x177));
        let _0x36ba57 = document[_0x494813(0x154)](_0x494813(0x18d) + totalMessages + _0x494813(0x186));
        const _0x279e38 = document[_0x494813(0x154)](_0x494813(0x18d) + totalMessages + '\x20.divider_container'),
            _0x34d1e6 = _0x36ba57[_0x494813(0x156)]()['height'],
            _0x37f010 = 0x2 * Math['round'](_0x34d1e6 / 0x1e);
        console['log']('Divider\x20amount', _0x34d1e6, _0x37f010);
        for (let _0x4df062 = 0x0; _0x4df062 < _0x37f010; _0x4df062++) {
            _0x279e38[_0x494813(0x12f)] += dividerHtml(0.2 * _0x4df062);
        }
        totalMessages > messagesLimit && removeRow();
    };

function removeRow() {
    const _0x1d7e78 = _0x273947;
    if (!$(removeSelector)[_0x1d7e78(0x16f)]) return;
    if (animationOut !== _0x1d7e78(0x155) || !$(removeSelector)[_0x1d7e78(0x119)](animationOut)) {
        hideAfter !== 0x3e7 ? $(removeSelector)[_0x1d7e78(0x17f)](animationOut)[_0x1d7e78(0x122)](0x3e8)[_0x1d7e78(0x172)](function () {
            const _0x235799 = _0x1d7e78;
            $(this)[_0x235799(0x18a)]()[_0x235799(0x12d)]();
        }) : $(removeSelector)[_0x1d7e78(0x17f)](animationOut)[_0x1d7e78(0x122)](0x3e8)[_0x1d7e78(0x172)](function () {
            const _0x4191c9 = _0x1d7e78;
            $(this)[_0x4191c9(0x18a)]()[_0x4191c9(0x12d)]();
        });
        return;
    }
    $(removeSelector)['animate']({
        'opacity': 0x0
    }, _0x1d7e78(0x167), function () {
        const _0x216c47 = _0x1d7e78;
        $(removeSelector)[_0x216c47(0x18a)]();
    });
}