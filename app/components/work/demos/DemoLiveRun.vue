<template>
  <span
    class="wdemo"
    style="
      display: block;
      background: #0e0e0e;
      border-radius: 14px;
      box-shadow: 0 28px 44px -26px rgba(0, 0, 0, 0.55);
      padding: 16px 18px;
      text-align: left;
      font-family: var(--font-mono);
      font-size: 12px;
      color: #e8e8e8;
      width: 380px;
    "
    ><span style="display: flex; justify-content: space-between; color: #a0a0a0; margin-bottom: 8px"
      ><span>Live run</span
      ><span style="color: #4ade80"><span class="pulse">&#9679;</span> run #4821</span></span
    ><span class="lr0" style="display: flex; gap: 14px; padding: 9px 0; border-top: 1px solid #222"
      ><span style="color: #8ea0ff; width: 44px; flex: 0 0 44px">plan</span
      ><span>find overdue invoices</span></span
    ><span class="lr1" style="display: flex; gap: 14px; padding: 9px 0; border-top: 1px solid #222"
      ><span style="color: #ffb86b; width: 44px; flex: 0 0 44px">tool</span
      ><span>query_erp · ok · 312ms</span></span
    ><span class="lr2" style="display: flex; gap: 14px; padding: 9px 0; border-top: 1px solid #222"
      ><span style="color: #a0a0a0; width: 44px; flex: 0 0 44px">log</span
      ><span>3 fields found in invoice.pdf</span></span
    ><span class="lr3" style="display: flex; gap: 14px; padding: 9px 0; border-top: 1px solid #222"
      ><span style="color: #ffb86b; width: 44px; flex: 0 0 44px">tool</span
      ><span>extract_pdf · ok</span></span
    ><span class="lr4" style="display: flex; gap: 14px; padding: 9px 0; border-top: 1px solid #222"
      ><span style="color: #4ade80; width: 44px; flex: 0 0 44px">check</span
      ><span>fields match source ✓</span></span
    ></span
  >
</template>
