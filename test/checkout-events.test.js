'use strict';

const { buyPage, licensePage } = require('../src/buy-page');
const { payPage } = require('../src/pay-page');

describe('checkout funnel events', () => {
  test('checkout reports submit, creation and failure without sending the email', () => {
    const html = buyPage('49000.00', '', '', {
      monthlyPrice: '5900.00',
      monthlyDays: 30,
      trialPrice: '1900.00',
      trialDays: 14,
      selectedPlan: 'annual',
    });
    expect(html).toContain("window.aproxTrack('buy_submit')");
    expect(html).toContain("window.aproxTrack('buy_submit_' + planCode)");
    expect(html).toContain("window.aproxTrack('buy_view_' + document.getElementById('plan').value)");
    expect(html).toContain('data-track="buy_switch_plan_');
    expect(html).toContain("window.aproxTrack('buy_created')");
    expect(html).toContain("window.aproxTrack('buy_failed')");
    expect(html).not.toContain("aproxTrack(form.email.value");
  });

  test('USDT payment page tracks copy, check, successful confirmation and license link', () => {
    const html = payPage({ id: 'ord-1', amount_usdt: '500.00' }, { address: 'T-address' });
    expect(html).toContain('data-track="pay_copy_amount"');
    expect(html).toContain('data-track="pay_copy_address"');
    expect(html).toContain('data-track="pay_copy_license"');
    expect(html).toContain('data-track="pay_check"');
    expect(html).toContain('data-track="pay_open_license"');
    expect(html).toContain("window.aproxTrack('pay_confirmed')");
    expect(html).toContain('if (window.aproxTrack) window.aproxTrack');
    expect(html).toContain("copyText(location.origin + '/license?order=' + encodeURIComponent(orderId), null, 'Ссылка на заказ скопирована. Сохраните её.')");
    expect(html).toContain('Платёж проверяется автоматически каждые 30 секунд.');
    expect(html).toContain('После подтверждения сети эта страница откроет лицензию.');
    expect(html).toContain('Если закрыть эту страницу, серверный таймер проверит платёж каждые 5 минут. Ключ появится по сохранённой ссылке.');
    expect(html).toContain('setInterval(check, 30000)');
    expect(html).toContain("document.addEventListener('visibilitychange'");
    expect(html).toContain("document.visibilityState === 'visible'");
    expect(html).toContain("window.addEventListener('pageshow'");
    expect(html).toContain('if (event.persisted) check()');
  });

  test('paid and pending licence pages track renewal and support actions', () => {
    const paid = licensePage({
      status: 'paid',
      license: 'abc.def',
      orderId: 'ord-1',
      expiresAt: '2099-12-17T20:40:00.000Z',
    });
    expect(paid).toContain('data-track="license_renew"');
    expect(paid).toContain('data-track="license_reminder_ics"');
    expect(paid).toContain('data-track="license_backup"');
    expect(paid).toContain('data-track="license_support"');
    expect(paid).toContain('data-track="license_copy_key"');
    expect(paid).toContain('data-track="license_copy_url"');
    const pending = licensePage({ status: 'pending', orderId: 'ord-1', method: 'crypto' });
    expect(pending).toContain('data-track="license_back_to_pay"');
    expect(pending).toContain("window.aproxTrack('license_activated')");
    expect(pending).toContain('setInterval(check, 15000)');
    expect(pending).toContain("document.addEventListener('visibilitychange'");
    expect(pending).toContain("document.visibilityState === 'visible'");
    expect(pending).toContain("window.addEventListener('pageshow'");
    expect(pending).toContain('if (event.persisted) check()');
  });
});
