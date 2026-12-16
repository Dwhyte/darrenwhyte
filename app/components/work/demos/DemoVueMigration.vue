<template>
  <span
    class="wdemo"
    style="
      display: block;
      background: #fff;
      border-radius: 14px;
      box-shadow:
        0 1px 0 rgba(0, 0, 0, 0.04),
        0 24px 40px -26px rgba(0, 0, 0, 0.35);
      padding: 16px 18px;
      text-align: left;
      width: 340px;
      box-sizing: border-box;
    "
    ><span
      style="
        display: flex;
        justify-content: space-between;
        font-family: var(--font-mono);
        font-size: 11px;
        color: #5e5e5e;
        margin-bottom: 8px;
      "
      ><span>Frontend migration</span><span>Laravel 4 &#8594; 10</span></span
    ><span
      style="
        display: block;
        height: 4px;
        border-radius: 2px;
        background: #f0f0ec;
        margin-bottom: 10px;
        overflow: hidden;
      "
      ><span class="fvbar" style="display: block; height: 100%; background: #16a34a"></span></span
    ><span
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 0;
        border-top: 1px solid #efefec;
        font-size: 13px;
        color: #111;
      "
      ><span style="font-family: var(--font-mono); font-size: 12px">Dashboard</span
      ><span style="position: relative; display: inline-block; width: 76px; height: 22px"
        ><span
          class="fva0"
          style="
            position: absolute;
            inset: 0;
            border-radius: 999px;
            background: #f0f0ec;
            color: #6b6b6b;
            font-family: var(--font-mono);
            font-size: 10.5px;
            display: flex;
            align-items: center;
            justify-content: center;
          "
          >Angular 1</span
        ><span
          class="fvb0"
          style="
            position: absolute;
            inset: 0;
            border-radius: 999px;
            background: #e6f6ea;
            color: #126b32;
            font-family: var(--font-mono);
            font-size: 10.5px;
            display: flex;
            align-items: center;
            justify-content: center;
          "
          >Vue 3</span
        ></span
      ></span
    ><span
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 0;
        border-top: 1px solid #efefec;
        font-size: 13px;
        color: #111;
      "
      ><span style="font-family: var(--font-mono); font-size: 12px">CampaignList</span
      ><span style="position: relative; display: inline-block; width: 76px; height: 22px"
        ><span
          class="fva1"
          style="
            position: absolute;
            inset: 0;
            border-radius: 999px;
            background: #f0f0ec;
            color: #6b6b6b;
            font-family: var(--font-mono);
            font-size: 10.5px;
            display: flex;
            align-items: center;
            justify-content: center;
          "
          >Angular 1</span
        ><span
          class="fvb1"
          style="
            position: absolute;
            inset: 0;
            border-radius: 999px;
            background: #e6f6ea;
            color: #126b32;
            font-family: var(--font-mono);
            font-size: 10.5px;
            display: flex;
            align-items: center;
            justify-content: center;
          "
          >Vue 3</span
        ></span
      ></span
    ><span
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 0;
        border-top: 1px solid #efefec;
        font-size: 13px;
        color: #111;
      "
      ><span style="font-family: var(--font-mono); font-size: 12px">CreatorCard</span
      ><span style="position: relative; display: inline-block; width: 76px; height: 22px"
        ><span
          class="fva2"
          style="
            position: absolute;
            inset: 0;
            border-radius: 999px;
            background: #f0f0ec;
            color: #6b6b6b;
            font-family: var(--font-mono);
            font-size: 10.5px;
            display: flex;
            align-items: center;
            justify-content: center;
          "
          >Angular 1</span
        ><span
          class="fvb2"
          style="
            position: absolute;
            inset: 0;
            border-radius: 999px;
            background: #e6f6ea;
            color: #126b32;
            font-family: var(--font-mono);
            font-size: 10.5px;
            display: flex;
            align-items: center;
            justify-content: center;
          "
          >Vue 3</span
        ></span
      ></span
    ><span
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 0;
        border-top: 1px solid #efefec;
        font-size: 13px;
        color: #111;
      "
      ><span style="font-family: var(--font-mono); font-size: 12px">BriefEditor</span
      ><span style="position: relative; display: inline-block; width: 76px; height: 22px"
        ><span
          class="fva3"
          style="
            position: absolute;
            inset: 0;
            border-radius: 999px;
            background: #f0f0ec;
            color: #6b6b6b;
            font-family: var(--font-mono);
            font-size: 10.5px;
            display: flex;
            align-items: center;
            justify-content: center;
          "
          >Angular 1</span
        ><span
          class="fvb3"
          style="
            position: absolute;
            inset: 0;
            border-radius: 999px;
            background: #e6f6ea;
            color: #126b32;
            font-family: var(--font-mono);
            font-size: 10.5px;
            display: flex;
            align-items: center;
            justify-content: center;
          "
          >Vue 3</span
        ></span
      ></span
    ><span
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 0;
        border-top: 1px solid #efefec;
        font-size: 13px;
        color: #111;
      "
      ><span style="font-family: var(--font-mono); font-size: 12px">Inbox</span
      ><span style="position: relative; display: inline-block; width: 76px; height: 22px"
        ><span
          class="fva4"
          style="
            position: absolute;
            inset: 0;
            border-radius: 999px;
            background: #f0f0ec;
            color: #6b6b6b;
            font-family: var(--font-mono);
            font-size: 10.5px;
            display: flex;
            align-items: center;
            justify-content: center;
          "
          >Angular 1</span
        ><span
          class="fvb4"
          style="
            position: absolute;
            inset: 0;
            border-radius: 999px;
            background: #e6f6ea;
            color: #126b32;
            font-family: var(--font-mono);
            font-size: 10.5px;
            display: flex;
            align-items: center;
            justify-content: center;
          "
          >Vue 3</span
        ></span
      ></span
    ></span
  >
</template>
