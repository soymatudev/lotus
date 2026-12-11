<?php

namespace Admi;

/**
 * MaPrear
 *
 * @Table(name="ma_prear")
 * @Entity
 */
class MaPrear
{
    public function getASClassName()
    {
        return 'Admi.MaPrear';
    }

    /**
     * @var string $tipPre
     *
     * @Column(name="tip_pre", type="string", length=2, nullable=false)
     * @Id
     */
    public $tipPre;

    /**
     * @var string $cveArt
     *
     * @Column(name="cve_art", type="string", length=30, nullable=false)
     * @Id
     */
    public $cveArt;

    /**
     * @var decimal $precio
     *
     * @Column(name="precio", type="decimal", nullable=true)
     */
    public $precio;

    /**
     * @var string $promSn
     *
     * @Column(name="prom_sn", type="string", length=1, nullable=true)
     */
    public $promSn;

    /**
     * @var string $cvePro
     *
     * @Column(name="cve_pro", type="string", length=2, nullable=true)
     */
    public $cvePro;

    /**
     * @var decimal $preAnt
     *
     * @Column(name="pre_ant", type="decimal", nullable=true)
     */
    public $preAnt;

    /**
     * @var decimal $preSig
     *
     * @Column(name="pre_sig", type="decimal", nullable=true)
     */
    public $preSig;

    /**
     * @var Zend_Date $fCambio
     *
     * @Column(name="f_cambio", type="date", nullable=true)
     */
    public $fCambio;

    /**
     * @var string $afeSn
     *
     * @Column(name="afe_sn", type="string", length=1, nullable=true)
     */
    public $afeSn;

    /**
     * @var string $camSn
     *
     * @Column(name="cam_sn", type="string", length=1, nullable=true)
     */
    public $camSn;

    /**
     * @var Zend_Date $fUltcam
     *
     * @Column(name="f_ultcam", type="date", nullable=true)
     */
    public $fUltcam;

    /**
     * @var string $cveMon
     *
     * @Column(name="cve_mon", type="string", length=2, nullable=true)
     */
    public $cveMon;

    /**
     * @var string $artAdc
     *
     * @Column(name="art_adc", type="string", length=30, nullable=true)
     */
    public $artAdc;

    /**
     * @var integer $canPr1
     *
     * @Column(name="can_pr1", type="integer", nullable=true)
     */
    public $canPr1;

    /**
     * @var integer $canPr2
     *
     * @Column(name="can_pr2", type="integer", nullable=true)
     */
    public $canPr2;


    /**
     * Set tipPre
     *
     * @param string $tipPre
     */
    public function setTipPre($tipPre)
    {
        $this->tipPre = $tipPre;
    }

    /**
     * Get tipPre
     *
     * @return string $tipPre
     */
    public function getTipPre()
    {
        return $this->tipPre;
    }

    /**
     * Set cveArt
     *
     * @param string $cveArt
     */
    public function setCveArt($cveArt)
    {
        $this->cveArt = $cveArt;
    }

    /**
     * Get cveArt
     *
     * @return string $cveArt
     */
    public function getCveArt()
    {
        return $this->cveArt;
    }

    /**
     * Set precio
     *
     * @param decimal $precio
     */
    public function setPrecio($precio)
    {
        $this->precio = $precio;
    }

    /**
     * Get precio
     *
     * @return decimal $precio
     */
    public function getPrecio()
    {
        return $this->precio;
    }

    /**
     * Set promSn
     *
     * @param string $promSn
     */
    public function setPromSn($promSn)
    {
        $this->promSn = $promSn;
    }

    /**
     * Get promSn
     *
     * @return string $promSn
     */
    public function getPromSn()
    {
        return $this->promSn;
    }

    /**
     * Set cvePro
     *
     * @param string $cvePro
     */
    public function setCvePro($cvePro)
    {
        $this->cvePro = $cvePro;
    }

    /**
     * Get cvePro
     *
     * @return string $cvePro
     */
    public function getCvePro()
    {
        return $this->cvePro;
    }

    /**
     * Set preAnt
     *
     * @param decimal $preAnt
     */
    public function setPreAnt($preAnt)
    {
        $this->preAnt = $preAnt;
    }

    /**
     * Get preAnt
     *
     * @return decimal $preAnt
     */
    public function getPreAnt()
    {
        return $this->preAnt;
    }

    /**
     * Set preSig
     *
     * @param decimal $preSig
     */
    public function setPreSig($preSig)
    {
        $this->preSig = $preSig;
    }

    /**
     * Get preSig
     *
     * @return decimal $preSig
     */
    public function getPreSig()
    {
        return $this->preSig;
    }

    /**
     * Set fCambio
     *
     * @param date $fCambio
     */
    public function setFCambio($fCambio)
    {
        $this->fCambio = $fCambio;
    }

    /**
     * Get fCambio
     *
     * @return date $fCambio
     */
    public function getFCambio()
    {
        return $this->fCambio;
    }

    /**
     * Set afeSn
     *
     * @param string $afeSn
     */
    public function setAfeSn($afeSn)
    {
        $this->afeSn = $afeSn;
    }

    /**
     * Get afeSn
     *
     * @return string $afeSn
     */
    public function getAfeSn()
    {
        return $this->afeSn;
    }

    /**
     * Set camSn
     *
     * @param string $camSn
     */
    public function setCamSn($camSn)
    {
        $this->camSn = $camSn;
    }

    /**
     * Get camSn
     *
     * @return string $camSn
     */
    public function getCamSn()
    {
        return $this->camSn;
    }

    /**
     * Set fUltcam
     *
     * @param date $fUltcam
     */
    public function setFUltcam($fUltcam)
    {
        $this->fUltcam = $fUltcam;
    }

    /**
     * Get fUltcam
     *
     * @return date $fUltcam
     */
    public function getFUltcam()
    {
        return $this->fUltcam;
    }

    /**
     * Set cveMon
     *
     * @param string $cveMon
     */
    public function setCveMon($cveMon)
    {
        $this->cveMon = $cveMon;
    }

    /**
     * Get cveMon
     *
     * @return string $cveMon
     */
    public function getCveMon()
    {
        return $this->cveMon;
    }

    /**
     * Set artAdc
     *
     * @param string $artAdc
     */
    public function setArtAdc($artAdc)
    {
        $this->artAdc = $artAdc;
    }

    /**
     * Get artAdc
     *
     * @return string $artAdc
     */
    public function getArtAdc()
    {
        return $this->artAdc;
    }

    /**
     * Set canPr1
     *
     * @param integer $canPr1
     */
    public function setCanPr1($canPr1)
    {
        $this->canPr1 = $canPr1;
    }

    /**
     * Get canPr1
     *
     * @return integer $canPr1
     */
    public function getCanPr1()
    {
        return $this->canPr1;
    }

    /**
     * Set canPr2
     *
     * @param integer $canPr2
     */
    public function setCanPr2($canPr2)
    {
        $this->canPr2 = $canPr2;
    }

    /**
     * Get canPr2
     *
     * @return integer $canPr2
     */
    public function getCanPr2()
    {
        return $this->canPr2;
    }
}