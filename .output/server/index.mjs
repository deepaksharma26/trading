globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx+unenv.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-07-17T13:16:04.714Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/assets/_app-OxjwoMCb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b107-vcWcv7GmoxPVFyCeHpy6NfiUrMA\"",
		"mtime": "2026-07-17T13:16:04.163Z",
		"size": 45319,
		"path": "../public/assets/_app-OxjwoMCb.js"
	},
	"/assets/_app.activity-ypH71gjR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2947-fuUbUSB8nqaKsK3MeH33ZGH1Sms\"",
		"mtime": "2026-07-17T13:16:04.163Z",
		"size": 10567,
		"path": "../public/assets/_app.activity-ypH71gjR.js"
	},
	"/assets/_app.admin-CTehWvOv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3dee-VL5wqkomEmAYD66KD1wKM5EhiKk\"",
		"mtime": "2026-07-17T13:16:04.163Z",
		"size": 15854,
		"path": "../public/assets/_app.admin-CTehWvOv.js"
	},
	"/assets/_app.dashboard-CXDkMzCG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"316-VuhEAgJkLKhJNj1ShdUJaMOxxsk\"",
		"mtime": "2026-07-17T13:16:04.163Z",
		"size": 790,
		"path": "../public/assets/_app.dashboard-CXDkMzCG.js"
	},
	"/assets/_app.positions-D8rqr23-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38b9-h28pxM/wGf2fuMtieJfqlh5Kff4\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 14521,
		"path": "../public/assets/_app.positions-D8rqr23-.js"
	},
	"/assets/Combination-Cb97_wwO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"54f9-MpKaZ14SZG0jfg0qxLNDbQ4Osds\"",
		"mtime": "2026-07-17T13:16:04.163Z",
		"size": 21753,
		"path": "../public/assets/Combination-Cb97_wwO.js"
	},
	"/assets/_app.screener-CAI4zKY0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15ee-q4vJaMNsSV7j+FvBgXUWtRTppxs\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 5614,
		"path": "../public/assets/_app.screener-CAI4zKY0.js"
	},
	"/assets/_app.dashboard-z3y9ZjEn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12b80-VqB9xYnJ+3nbXjnSTmECSFY7RzM\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 76672,
		"path": "../public/assets/_app.dashboard-z3y9ZjEn.js"
	},
	"/assets/_app.settings-BgCwSNUm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9fed-bjcq/JAkMgF6C8X0GJYahjfbGGI\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 40941,
		"path": "../public/assets/_app.settings-BgCwSNUm.js"
	},
	"/assets/activity-C7YmBjtl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ea-Z3QVbzvjDdLPyrvOW+psTGYOhjE\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 234,
		"path": "../public/assets/activity-C7YmBjtl.js"
	},
	"/assets/alert-dialog-3JQjn0tC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10dd-HOIiw8l44J6sRoUcVQzIEhlD6Ec\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 4317,
		"path": "../public/assets/alert-dialog-3JQjn0tC.js"
	},
	"/assets/alert-rules-DnxXaRg4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fad-+gad7byAzSIG7uJtscZRYNemU98\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 4013,
		"path": "../public/assets/alert-rules-DnxXaRg4.js"
	},
	"/assets/arrow-up-V0lmS6Q4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"112-JtfpmsU0ffcS+MDKMAsYyBFoesM\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 274,
		"path": "../public/assets/arrow-up-V0lmS6Q4.js"
	},
	"/assets/auto-exit-log-Cv7HB42r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d5-ku4xfeDqrqTvVNXCnj/gD5cwHRw\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 1493,
		"path": "../public/assets/auto-exit-log-Cv7HB42r.js"
	},
	"/assets/arrow-up-down-B2gbXGAP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f5-LsRiffHSzgp4DZwTsah2UlGw/Ig\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 245,
		"path": "../public/assets/arrow-up-down-B2gbXGAP.js"
	},
	"/assets/_app.signals-BvukvwvW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6e22-wE87KBayKG6h/DNvYBs/wg5cvBM\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 28194,
		"path": "../public/assets/_app.signals-BvukvwvW.js"
	},
	"/assets/backend-client-B1H8RQRA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10e5-j3gv23ng7Or/C+RD1DKiFQdLNIo\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 4325,
		"path": "../public/assets/backend-client-B1H8RQRA.js"
	},
	"/assets/button-_1fgZrqw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1142-a6IaYKMbzrsJx3kNpiOOei9lFuY\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 4418,
		"path": "../public/assets/button-_1fgZrqw.js"
	},
	"/assets/badge-DigcQbLh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"348-eSwBLcLKOxduSjRLGubDYZOCcw4\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 840,
		"path": "../public/assets/badge-DigcQbLh.js"
	},
	"/assets/card-c8v1XO87.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"443-M/eHwA/lg9Mr3BYqSvpVE8SZ6CA\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 1091,
		"path": "../public/assets/card-c8v1XO87.js"
	},
	"/assets/check-C80t6O2w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7c-nFXwVRkfUno3EkUIDovmbKs17QM\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 124,
		"path": "../public/assets/check-C80t6O2w.js"
	},
	"/assets/_app.reports-DkWyvlYD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"63fa3-+90ZzMjMdJwu0UztTL9dazgwF+Q\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 409507,
		"path": "../public/assets/_app.reports-DkWyvlYD.js"
	},
	"/assets/chart-line-CrFBVhA2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b8-H8pjqBOb+mbHKAIfkCNSxmYAm7k\"",
		"mtime": "2026-07-17T13:16:04.164Z",
		"size": 184,
		"path": "../public/assets/chart-line-CrFBVhA2.js"
	},
	"/assets/_app.chart-B_4twg8-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31b3f-RFs1dyGXRHE9w1qKxLYhBkoOxjM\"",
		"mtime": "2026-07-17T13:16:04.163Z",
		"size": 203583,
		"path": "../public/assets/_app.chart-B_4twg8-.js"
	},
	"/assets/checkbox-BcXihud_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10ac-0Q/+XhVi+mlq19sPaOCmZTnftKw\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 4268,
		"path": "../public/assets/checkbox-BcXihud_.js"
	},
	"/assets/chevron-right-Bc88wq4E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cf-8ECXmIf2oqeyvOaY9wI9fIqbxAE\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 207,
		"path": "../public/assets/chevron-right-Bc88wq4E.js"
	},
	"/assets/circle-check-DhNQYuKt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b2-xora9A94aWdLzTB1eXre7cb9RBM\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 178,
		"path": "../public/assets/circle-check-DhNQYuKt.js"
	},
	"/assets/createLucideIcon-CT4TajGW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6f58-ntMRtfko2TqQlSdBvHHxTxnfkTM\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 28504,
		"path": "../public/assets/createLucideIcon-CT4TajGW.js"
	},
	"/assets/command-BcJIwGEO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3552-pwKZ4eSiJsQCsyzAd42NbeDcwfU\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 13650,
		"path": "../public/assets/command-BcJIwGEO.js"
	},
	"/assets/dist-AjIUqFKH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1115-U71dXsOcHOznog5XveQSrTbKvx0\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 4373,
		"path": "../public/assets/dist-AjIUqFKH.js"
	},
	"/assets/delta-account-DHpPhEU4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97e-zPwmuhUXBoOlGhuhxu4tCeMoeY8\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 2430,
		"path": "../public/assets/delta-account-DHpPhEU4.js"
	},
	"/assets/dist-B4Rn44M_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7f5d-ED9mSuJOqWsbZ4qGUmqjRxoZyIw\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 32605,
		"path": "../public/assets/dist-B4Rn44M_.js"
	},
	"/assets/dist-BP9v0gZx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11d-pYeksYcJFH3/FJro+s+X79DnmxM\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 285,
		"path": "../public/assets/dist-BP9v0gZx.js"
	},
	"/assets/dist-Bgx0WASt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"277-64CJiDH5Yto++STdx2o+hPmzcdo\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 631,
		"path": "../public/assets/dist-Bgx0WASt.js"
	},
	"/assets/dist-BoN3do_N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"562-I6GkNWn7sccR0kGYIRRmG7jNlSs\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 1378,
		"path": "../public/assets/dist-BoN3do_N.js"
	},
	"/assets/dist-D-2FRcwu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6760-eV7kGJW9m6+Xx5Glj98QUD8bYy8\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 26464,
		"path": "../public/assets/dist-D-2FRcwu.js"
	},
	"/assets/dist-DOjy0eOF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"245-tA8wWQlcCBz66nkN+58sv92ebpw\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 581,
		"path": "../public/assets/dist-DOjy0eOF.js"
	},
	"/assets/dist-DjR3GcOL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b0-Wvr2AKQ0AhBgtVZen9FjDtPMIqc\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 2224,
		"path": "../public/assets/dist-DjR3GcOL.js"
	},
	"/assets/dist-DrnDsSG9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c8-n7T8t0mfVV/GlGcWizbw3jzzVQ8\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 456,
		"path": "../public/assets/dist-DrnDsSG9.js"
	},
	"/assets/dist-HSNLmzSP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae9-ktRaxuV4ACkjKo5eEPkarnkZ5PI\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 2793,
		"path": "../public/assets/dist-HSNLmzSP.js"
	},
	"/assets/download-DsWZIoaa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e8-1uIzAwPoH0TUFB21D9CxMPbGH5U\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 232,
		"path": "../public/assets/download-DsWZIoaa.js"
	},
	"/assets/eye-BQ-WF6mb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"279-fcnB8DGCOhyq92mAZjKHo4G63+E\"",
		"mtime": "2026-07-17T13:16:04.165Z",
		"size": 633,
		"path": "../public/assets/eye-BQ-WF6mb.js"
	},
	"/assets/inbox-6hOCuwCs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11e-GYYPvRv1DfRmuux0e3MRebab+dk\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 286,
		"path": "../public/assets/inbox-6hOCuwCs.js"
	},
	"/assets/feed-health-9rG0GolF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10cb-y7dbMWQ4Gomn5RCFvU9lgc+9UHU\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 4299,
		"path": "../public/assets/feed-health-9rG0GolF.js"
	},
	"/assets/label-BFjq33X0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ba-WEbs+TrcwIVVUoZNVe6R+ZHdyOc\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 698,
		"path": "../public/assets/label-BFjq33X0.js"
	},
	"/assets/input-BJLfYBx8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"294-uXX9xb9hVfbJPT5Rqyr2ayodmmc\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 660,
		"path": "../public/assets/input-BJLfYBx8.js"
	},
	"/assets/jsx-runtime-DUAcabCT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42a-6CWT3JsIzkgrrMo5qQ6L1UWEbvM\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 1066,
		"path": "../public/assets/jsx-runtime-DUAcabCT.js"
	},
	"/assets/layers-BCPLal6T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a5-p9NV0pceLLvK4nWeHD8J7GrjjrQ\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 421,
		"path": "../public/assets/layers-BCPLal6T.js"
	},
	"/assets/index-JjuYTprZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ec8a-FhE7Y1X3rR/EglR0A4n0mxsFwoc\"",
		"mtime": "2026-07-17T13:16:04.163Z",
		"size": 322698,
		"path": "../public/assets/index-JjuYTprZ.js"
	},
	"/assets/link-CgbjVkPd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5b4a-sol4ZIeE5S4VmDhFB+MtweubNag\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 23370,
		"path": "../public/assets/link-CgbjVkPd.js"
	},
	"/assets/loader-circle-BEiFI2co.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-rMsJ04uDhHc2Q1cAgHIv3poWyv0\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 144,
		"path": "../public/assets/loader-circle-BEiFI2co.js"
	},
	"/assets/login-DR6PAaVG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2280-eiKrI2cCGzKaTJtIIz0J8Skh7y8\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 8832,
		"path": "../public/assets/login-DR6PAaVG.js"
	},
	"/assets/mock-data-vn88oSLZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"251-und1v2HUvaIlG7wz5sDo4KbHNRo\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 593,
		"path": "../public/assets/mock-data-vn88oSLZ.js"
	},
	"/assets/oauth-callback-CwzexXzA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"700-7sdbiY6fPyMrrbJRXR5zy51N2ys\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 1792,
		"path": "../public/assets/oauth-callback-CwzexXzA.js"
	},
	"/assets/popover-5L-n99vO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15d3-JYXgmpBN7KNIUxd5X0BbcCHPhR4\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 5587,
		"path": "../public/assets/popover-5L-n99vO.js"
	},
	"/assets/react-DbyrFoBd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d67-mi2wZUq39ijUTZDJBuXqznfenBA\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 7527,
		"path": "../public/assets/react-DbyrFoBd.js"
	},
	"/assets/react-dom-i-Mcm3wj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"df6-aOJxU10CagdMZg7N9XS7X0z//ps\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 3574,
		"path": "../public/assets/react-dom-i-Mcm3wj.js"
	},
	"/assets/search-Clu-NHlf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae-ZLQ/fPuv7dmlCUl2bea3uzKr6UU\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 174,
		"path": "../public/assets/search-Clu-NHlf.js"
	},
	"/assets/select-CHUDLjwu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56dc-Jw1a7COp+4eHEkQ/gn1jXm6nhn0\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 22236,
		"path": "../public/assets/select-CHUDLjwu.js"
	},
	"/assets/shield-alert-DJogVWVN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"161-PhB8ZdKyovkrzik94ve90Q4NlF4\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 353,
		"path": "../public/assets/shield-alert-DJogVWVN.js"
	},
	"/assets/shield-check-C8ehU53Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"140-PIh8q8+i2CAfprNSww5gscq0ShE\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 320,
		"path": "../public/assets/shield-check-C8ehU53Z.js"
	},
	"/assets/register-C_V9kOma.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b2f-/0MfLQ1hzYDHe5Xl6j+90lcsvv4\"",
		"mtime": "2026-07-17T13:16:04.166Z",
		"size": 6959,
		"path": "../public/assets/register-C_V9kOma.js"
	},
	"/assets/skeleton-CGEyL-f_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef-09CHRRjcO32ZCc1kh23qmKeShzY\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 239,
		"path": "../public/assets/skeleton-CGEyL-f_.js"
	},
	"/assets/sortable-th-CERQt6Do.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f6-7RaSyOXcKMcZPpGbCO9h07XoZBc\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 758,
		"path": "../public/assets/sortable-th-CERQt6Do.js"
	},
	"/assets/switch-0enaN6dN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7c-xK1hP9xLg2phFQtVN73qKzZ/ZVE\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 3964,
		"path": "../public/assets/switch-0enaN6dN.js"
	},
	"/assets/table-DrYofafu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"693-ubciJ2/sS6bEWQNRW88KumhjdMA\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 1683,
		"path": "../public/assets/table-DrYofafu.js"
	},
	"/assets/styles-ZcTzgDyh.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1cb43-6TTwhuSY5CrU2d51C0aZaXHmjD4\"",
		"mtime": "2026-07-17T13:16:04.168Z",
		"size": 117571,
		"path": "../public/assets/styles-ZcTzgDyh.css"
	},
	"/assets/tabs-K-ak-GRX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bdc-seYjp26JX5ff+Dg/N1LHr8BgHAM\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 7132,
		"path": "../public/assets/tabs-K-ak-GRX.js"
	},
	"/assets/trash-2-VP_wRQ3N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"148-l115PzUH8l0qNXzOnvUmfkJzbsQ\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 328,
		"path": "../public/assets/trash-2-VP_wRQ3N.js"
	},
	"/assets/trade-approval-B_cW4AMi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"569-dx5hADHLI8tL0cXa97htT4y/Pmw\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 1385,
		"path": "../public/assets/trade-approval-B_cW4AMi.js"
	},
	"/assets/trend-matrix-prefs-C4-rXcZ6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1060-PE9TeG5dPm27hCqPi4llmMrln98\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 4192,
		"path": "../public/assets/trend-matrix-prefs-C4-rXcZ6.js"
	},
	"/assets/trending-down-DQkVARoV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b2-luQHQVVhcjAN2ekxSHc3lSParYI\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 178,
		"path": "../public/assets/trending-down-DQkVARoV.js"
	},
	"/assets/triangle-alert-D6mQMts7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109-n63svWbh9SucEdSroHD3QVRPgNI\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 265,
		"path": "../public/assets/triangle-alert-D6mQMts7.js"
	},
	"/assets/trending-up-DTQc8iCi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"af-dtnO3x3YYgV7fe28LkG9j+KAdk8\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 175,
		"path": "../public/assets/trending-up-DTQc8iCi.js"
	},
	"/assets/use-backend-stream-Nqso1avu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"68d-dVw0VXMAqZvdWJcvG0zjHiiG6bI\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 1677,
		"path": "../public/assets/use-backend-stream-Nqso1avu.js"
	},
	"/assets/use-connection-toasts-CoD0_-2z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"aeb-1iM4zvdm4LBvIJ+WRmtaeRfHC/c\"",
		"mtime": "2026-07-17T13:16:04.167Z",
		"size": 2795,
		"path": "../public/assets/use-connection-toasts-CoD0_-2z.js"
	},
	"/assets/use-live-pnl-kougdqKA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"96b-SJAUtnjbH1uhJbmmw2uO+/ix3jo\"",
		"mtime": "2026-07-17T13:16:04.168Z",
		"size": 2411,
		"path": "../public/assets/use-live-pnl-kougdqKA.js"
	},
	"/assets/use-sort-B2zEDWiW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"295-6iciQ0SayTNwziyvLnpviccoaAo\"",
		"mtime": "2026-07-17T13:16:04.168Z",
		"size": 661,
		"path": "../public/assets/use-sort-B2zEDWiW.js"
	},
	"/assets/useNavigate-Cr2j8Jjv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11a-dV9q/VZ1156gkz4fcsfw0C3Y7uc\"",
		"mtime": "2026-07-17T13:16:04.168Z",
		"size": 282,
		"path": "../public/assets/useNavigate-Cr2j8Jjv.js"
	},
	"/assets/user-prefs-DZ_tFmAB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1261-OArhg18Q72Yihbeik6kSnkglWKc\"",
		"mtime": "2026-07-17T13:16:04.168Z",
		"size": 4705,
		"path": "../public/assets/user-prefs-DZ_tFmAB.js"
	},
	"/assets/useQuery-Cws5nkkh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2272-Te5FB6D5LxhkT6vYZBYZWOtErHE\"",
		"mtime": "2026-07-17T13:16:04.168Z",
		"size": 8818,
		"path": "../public/assets/useQuery-Cws5nkkh.js"
	},
	"/assets/x-u6bP_wEq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-Lmx/gF0k8StBIB3lFFQbVfPxl7Y\"",
		"mtime": "2026-07-17T13:16:04.168Z",
		"size": 154,
		"path": "../public/assets/x-u6bP_wEq.js"
	},
	"/assets/zap-nEeUsQi7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"106-6qwbG/3TLQfutAfileVrW6tsWhY\"",
		"mtime": "2026-07-17T13:16:04.168Z",
		"size": 262,
		"path": "../public/assets/zap-nEeUsQi7.js"
	},
	"/assets/wallet-DgEnG3d5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11e-JTRKbzGiMZTZ41vjApaGezoJyCo\"",
		"mtime": "2026-07-17T13:16:04.168Z",
		"size": 286,
		"path": "../public/assets/wallet-DgEnG3d5.js"
	},
	"/assets/use-delta-tickers-ignQFBWl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1808-FlqBGBKUWWE40o/4UfdQMYcWMAo\"",
		"mtime": "2026-07-17T13:16:04.168Z",
		"size": 6152,
		"path": "../public/assets/use-delta-tickers-ignQFBWl.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_zxqsd_ = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_zxqsd_
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
